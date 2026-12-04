using UnityEngine;

namespace Atomix.Core
{
    /// <summary>Validates the minimum runtime configuration for the active scene.</summary>
    [DisallowMultipleComponent]
    public sealed class AppBootstrap : MonoBehaviour
    {
        [SerializeField] private bool keepAliveAcrossScenes;

        private void Awake()
        {
            if (keepAliveAcrossScenes)
                DontDestroyOnLoad(gameObject);

            Application.targetFrameRate = 60;
            QualitySettings.vSyncCount = 0;

            if (Screen.orientation == ScreenOrientation.AutoRotation)
            {
                Screen.autorotateToPortrait = false;
                Screen.autorotateToPortraitUpsideDown = false;
                Screen.autorotateToLandscapeLeft = true;
                Screen.autorotateToLandscapeRight = true;
            }
        }
    }
}
