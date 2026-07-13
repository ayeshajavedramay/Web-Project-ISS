import axios from "axios";

export const fetchProfile = async (email) => {
  return await axios.post("https://iss.site.je/Database/fetch_profile.php", { email });
};

export const updateProfile = async (profileData) => {
  return await axios.post("https://iss.site.je/Database/update_profile.php", profileData);
};

export const deleteProfile = async (email) => {
  return await axios.post("https://iss.site.je/Database/delete_profile.php", { email });
};

