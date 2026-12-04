using System;
using UnityEngine;

namespace Atomix.Persistence
{
    [Serializable]
    public sealed class SaveData
    {
        public int schemaVersion = 1;
        public string language = "en";
        public int cameraMode = 1;
        public Vector3 playerPosition;
        public string lastScene = "Laboratory";
    }
}
