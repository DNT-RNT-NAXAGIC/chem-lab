using System;
using System.IO;
using UnityEngine;

namespace Atomix.Persistence
{
    /// <summary>Small offline-first JSON save service. Cloud sync can be added behind ISaveService later.</summary>
    public sealed class LocalSaveService : MonoBehaviour
    {
        private const int CurrentSchemaVersion = 1;
        private string SavePath => Path.Combine(Application.persistentDataPath, "atomix-save.json");

        public bool TrySave(SaveData data, out string error)
        {
            error = null;
            if (data == null) { error = "Save data is null."; return false; }

            try
            {
                data.schemaVersion = CurrentSchemaVersion;
                string json = JsonUtility.ToJson(data, true);
                string temporaryPath = SavePath + ".tmp";
                File.WriteAllText(temporaryPath, json);

                if (File.Exists(SavePath))
                {
                    string backupPath = SavePath + ".bak";
                    File.Copy(SavePath, backupPath, true);
                    File.Delete(SavePath);
                }

                File.Move(temporaryPath, SavePath);
                return true;
            }
            catch (Exception exception)
            {
                error = exception.Message;
                Debug.LogError($"ATOMIX save failed: {exception}");
                return false;
            }
        }

        public bool TryLoad(out SaveData data, out string error)
        {
            data = null;
            error = null;

            try
            {
                if (!File.Exists(SavePath)) { error = "No local save exists."; return false; }

                data = JsonUtility.FromJson<SaveData>(File.ReadAllText(SavePath));
                if (data == null || data.schemaVersion > CurrentSchemaVersion)
                {
                    data = null;
                    error = "Save format is invalid or newer than this application.";
                    return false;
                }

                if (data.schemaVersion < CurrentSchemaVersion)
                    data.schemaVersion = CurrentSchemaVersion;

                return true;
            }
            catch (Exception exception)
            {
                error = exception.Message;
                data = null;
                Debug.LogError($"ATOMIX load failed: {exception}");
                return false;
            }
        }
    }
}
