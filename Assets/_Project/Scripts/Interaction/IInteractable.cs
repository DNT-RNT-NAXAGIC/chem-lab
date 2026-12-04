namespace Atomix.Interaction
{
    public interface IInteractable
    {
        string InteractionId { get; }
        string DisplayNameKey { get; }
        void Interact();
    }
}
