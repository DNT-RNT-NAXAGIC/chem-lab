using UnityEngine;
using UnityEngine.InputSystem;

namespace Atomix.CameraSystem
{
    public enum CameraMode { FirstPerson, ThirdPerson }

    /// <summary>One physical camera with two viewpoints to keep mobile rendering inexpensive.</summary>
    public sealed class CameraController : MonoBehaviour
    {
        [SerializeField] private Transform cameraPivot;
        [SerializeField] private Camera playerCamera;
        [SerializeField] private InputActionReference lookAction;
        [SerializeField] private InputActionReference switchCameraAction;
        [SerializeField] private LayerMask cameraCollisionMask = ~0;
        [SerializeField] private float lookSensitivity = 0.12f;
        [SerializeField] private float pitchMin = -65f;
        [SerializeField] private float pitchMax = 75f;
        [SerializeField] private float transitionSpeed = 12f;
        [SerializeField] private float collisionRadius = 0.18f;
        [SerializeField] private float collisionPadding = 0.08f;

        private CameraMode mode = CameraMode.ThirdPerson;
        private float yaw;
        private float pitch = 12f;
        private Vector3 currentOffset;
        private Vector3 firstPersonOffset = new Vector3(0f, 1.62f, 0f);
        private Vector3 thirdPersonOffset = new Vector3(0f, 1.75f, -3.4f);

        public CameraMode Mode => mode;

        private void OnEnable()
        {
            if (lookAction != null) lookAction.action.Enable();
            if (switchCameraAction != null)
            {
                switchCameraAction.action.performed += OnSwitchCamera;
                switchCameraAction.action.Enable();
            }
        }

        private void OnDisable()
        {
            if (lookAction != null) lookAction.action.Disable();
            if (switchCameraAction != null)
            {
                switchCameraAction.action.performed -= OnSwitchCamera;
                switchCameraAction.action.Disable();
            }
        }

        private void Start()
        {
            if (cameraPivot == null || playerCamera == null)
            {
                Debug.LogError("CameraController requires Camera Pivot and Player Camera references.", this);
                enabled = false;
                return;
            }

            yaw = transform.eulerAngles.y;
            currentOffset = mode == CameraMode.FirstPerson ? firstPersonOffset : thirdPersonOffset;
        }

        private void LateUpdate()
        {
            if (cameraPivot == null || playerCamera == null) return;

            if (lookAction != null)
            {
                Vector2 look = lookAction.action.ReadValue<Vector2>();
                yaw += look.x * lookSensitivity;
                pitch = Mathf.Clamp(pitch - look.y * lookSensitivity, pitchMin, pitchMax);
            }

            transform.rotation = Quaternion.Euler(0f, yaw, 0f);
            cameraPivot.localRotation = Quaternion.Euler(pitch, 0f, 0f);

            Vector3 targetOffset = mode == CameraMode.FirstPerson ? firstPersonOffset : thirdPersonOffset;
            currentOffset = Vector3.Lerp(currentOffset, targetOffset, 1f - Mathf.Exp(-transitionSpeed * Time.deltaTime));

            Vector3 desiredLocal = currentOffset;
            if (mode == CameraMode.ThirdPerson)
            {
                Vector3 origin = cameraPivot.position;
                Vector3 desiredWorld = cameraPivot.TransformPoint(currentOffset);
                Vector3 direction = desiredWorld - origin;
                float distance = direction.magnitude;

                if (distance > 0.001f && Physics.SphereCast(origin, collisionRadius, direction.normalized,
                        out RaycastHit hit, distance, cameraCollisionMask, QueryTriggerInteraction.Ignore))
                {
                    float safeDistance = Mathf.Max(0.05f, hit.distance - collisionPadding);
                    desiredWorld = origin + direction.normalized * safeDistance;
                    desiredLocal = cameraPivot.InverseTransformPoint(desiredWorld);
                }
            }

            playerCamera.transform.localPosition = desiredLocal;
            playerCamera.transform.localRotation = Quaternion.identity;
        }

        public void ToggleMode() =>
            mode = mode == CameraMode.FirstPerson ? CameraMode.ThirdPerson : CameraMode.FirstPerson;

        public void SetMode(CameraMode value) => mode = value;

        private void OnSwitchCamera(InputAction.CallbackContext _) => ToggleMode();
    }
}
