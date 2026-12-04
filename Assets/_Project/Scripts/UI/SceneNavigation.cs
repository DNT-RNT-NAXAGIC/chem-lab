using UnityEngine;
using UnityEngine.SceneManagement;

namespace Atomix.UI
{
    public sealed class SceneNavigation : MonoBehaviour
    {
        public void LoadLaboratory() => Load("Laboratory");
        public void LoadMainMenu() => Load("MainMenu");
        public void QuitApplication() => Application.Quit();

        private static void Load(string sceneName)
        {
            if (!Application.CanStreamedLevelBeLoaded(sceneName))
            {
                Debug.LogError($"Scene '{sceneName}' is not in Build Settings. Add it before using this menu action.");
                return;
            }

            SceneManager.LoadScene(sceneName);
        }
    }
}
