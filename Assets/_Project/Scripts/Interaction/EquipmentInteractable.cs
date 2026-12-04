using UnityEngine;
using Atomix.Equipment;

namespace Atomix.Interaction
{
    public sealed class EquipmentInteractable : MonoBehaviour, IInteractable
    {
        [SerializeField] private EquipmentData equipment;
        [SerializeField] private Transform inspectionPivot;

        public string InteractionId => equipment != null ? equipment.EquipmentId : gameObject.name;
        public string DisplayNameKey => equipment != null ? equipment.DisplayNameKey : "equipment.unknown";

        public void Interact()
        {
            Debug.Log($"Inspect equipment: {InteractionId}", this);
            // Phase 1 interaction hook. Inspection UI is wired in the next UI implementation step.
        }
    }
}
