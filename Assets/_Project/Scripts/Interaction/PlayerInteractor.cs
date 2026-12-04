using UnityEngine;
using UnityEngine.InputSystem;

namespace Atomix.Interaction
{
    public sealed class PlayerInteractor : MonoBehaviour
    {
        [SerializeField] private Camera sourceCamera;
        [SerializeField] private InputActionReference interactAction;
        [SerializeField, Min(0.1f)] private float interactionDistance = 3f;
        [SerializeField] private LayerMask interactableLayers = ~0;

        private IInteractable currentTarget;

        private void OnEnable()
        {
            if (interactAction == null) return;
            interactAction.action.performed += OnInteract;
            interactAction.action.Enable();
        }

        private void OnDisable()
        {
            if (interactAction == null) return;
            interactAction.action.performed -= OnInteract;
            interactAction.action.Disable();
        }

        private void Update()
        {
            currentTarget = null;
            if (sourceCamera == null) return;

            Ray ray = sourceCamera.ViewportPointToRay(new Vector3(0.5f, 0.5f, 0f));
            if (!Physics.Raycast(ray, out RaycastHit hit, interactionDistance, interactableLayers,
                    QueryTriggerInteraction.Ignore)) return;

            MonoBehaviour[] behaviours = hit.collider.GetComponentsInParent<MonoBehaviour>();
            foreach (MonoBehaviour behaviour in behaviours)
            {
                if (behaviour is IInteractable interactable)
                {
                    currentTarget = interactable;
                    break;
                }
            }
        }

        private void OnInteract(InputAction.CallbackContext _)
        {
            currentTarget?.Interact();
        }

        public string GetCurrentDisplayNameKey() => currentTarget?.DisplayNameKey;
    }
}
