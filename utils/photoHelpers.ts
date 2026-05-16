import * as ImagePicker from "expo-image-picker";

export type PickedPhoto = {
  uri: string;
};

export async function pickPhotosFromLibrary(): Promise<PickedPhoto[] | null> {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

  if (!permission.granted) {
    alert("Photo access is needed to build your recap.");
    return null;
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ["images"],
    allowsMultipleSelection: true,
    quality: 1,
    selectionLimit: 10,
  });

  if (result.canceled) {
    return null;
  }

  return result.assets.map((asset) => ({ uri: asset.uri }));
}
