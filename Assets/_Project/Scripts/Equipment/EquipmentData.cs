using UnityEngine;

namespace Atomix.Equipment
{
    [CreateAssetMenu(fileName = "Equipment_", menuName = "ATOMIX/Equipment Definition")]
    public sealed class EquipmentData : ScriptableObject
    {
        [SerializeField] private string equipmentId;
        [SerializeField] private string displayNameKey;
        [SerializeField, TextArea] private string descriptionKey;
        [SerializeField] private Sprite icon;
        [SerializeField] private GameObject prefab;

        public string EquipmentId => equipmentId;
        public string DisplayNameKey => displayNameKey;
        public string DescriptionKey => descriptionKey;
        public Sprite Icon => icon;
        public GameObject Prefab => prefab;

#if UNITY_EDITOR
        private void OnValidate()
        {
            equipmentId = equipmentId?.Trim();
            if (string.IsNullOrWhiteSpace(equipmentId))
                Debug.LogWarning($"Equipment asset '{name}' needs a stable equipment ID.", this);
        }
#endif
    }
}
