import { useEffect, useState } from "react";
import "../styles/Settings.css";
import Navbar from "../components/Navbar";
import { updateProfile, changePassword, deleteAccount } from "../api/userApi";
import axiosInstance from "../api/axiosInstance";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function Settings() {
  const navigate = useNavigate();

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    profileImage: "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [imageFile, setImageFile] = useState(null);

  useEffect(() => {
    fetchUser();
  }, []);

  // ✅ Fetch logged-in user
  const fetchUser = async () => {
    try {
      const res = await axiosInstance.get("/users/me");
      setProfile({
        name: res.data.user.name,
        email: res.data.user.email,
        phone: res.data.user.phone || "",
        profileImage: res.data.user.profileImage || "",
      });
    } catch {
      toast.error("Failed to load user data");
    }
  };

  // ✅ Update Profile
  const handleProfileSave = async () => {
    try {
      const formData = new FormData();
      formData.append("name", profile.name);
      formData.append("email", profile.email);
      formData.append("phone", profile.phone);

      if (imageFile) {
        formData.append("profileImage", imageFile);
      }

      await updateProfile(formData);

      toast.success("Profile updated successfully!");
      fetchUser(); // refresh updated data
    } catch {
      toast.error("Profile update failed");
    }
  };

  // ✅ Change Password
  const handlePasswordChange = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      return toast.error("Passwords do not match");
    }

    try {
      await changePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword,
      });

      toast.success("Password updated successfully!");

      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch {
      toast.error("Password change failed");
    }
  };

  // ✅ Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.success("Logged out successfully");
    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  // ✅ Delete Account
  const handleDeleteAccount = async () => {
    if (!window.confirm("Are you sure? This cannot be undone.")) return;

    try {
      await deleteAccount();
      localStorage.removeItem("token");
      toast.success("Account deleted successfully");
      setTimeout(() => {
        navigate("/");
      }, 1500);
    } catch {
      toast.error("Account deletion failed");
    }
  };

  return (
    <>
      <Navbar />

      <div className="settings-wrapper">
        <div className="settings-card">
          <h2 className="page-title">Account Settings</h2>

          {/* ================= PROFILE ================= */}
         {/* ================= PROFILE ================= */}
<div className="settings-section">
  <h3>Profile Information</h3>

  <div className="profile-image-section">
  {profile.profileImage ? (
    <img
      src={profile.profileImage}
      alt="Profile"
      className="profile-image"
      onError={(e) => {
        e.target.src = "";
      }}
    />
  ) : (
    <div className="profile-placeholder">👤</div>
  )}

    <input
      type="file"
      id="imageUpload"
      hidden
      onChange={(e) => setImageFile(e.target.files[0])}
    />

    <label htmlFor="imageUpload" className="upload-btn">
      Change Photo
    </label>
  </div>

  <label>Full Name</label>
  <input
    type="text"
    value={profile.name}
    onChange={(e) =>
      setProfile({ ...profile, name: e.target.value })
    }
  />

  <label>Email</label>
  <input
    type="email"
    value={profile.email}
    onChange={(e) =>
      setProfile({ ...profile, email: e.target.value })
    }
  />

  <label>Phone</label>
  <input
    type="text"
    value={profile.phone}
    onChange={(e) =>
      setProfile({ ...profile, phone: e.target.value })
    }
  />

  <button className="primary-btn" onClick={handleProfileSave}>
    Save Changes
  </button>
</div>


          {/* ================= PASSWORD ================= */}
          <div className="settings-section">
            <h3>Change Password</h3>

            <input
              type="password"
              placeholder="Current Password"
              value={passwordData.currentPassword}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  currentPassword: e.target.value,
                })
              }
            />

            <input
              type="password"
              placeholder="New Password"
              value={passwordData.newPassword}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  newPassword: e.target.value,
                })
              }
            />

            <input
              type="password"
              placeholder="Confirm New Password"
              value={passwordData.confirmPassword}
              onChange={(e) =>
                setPasswordData({
                  ...passwordData,
                  confirmPassword: e.target.value,
                })
              }
            />

            <button className="primary-btn" onClick={handlePasswordChange}>
              Update Password
            </button>
          </div>

          {/* ================= ACCOUNT ACTIONS ================= */}
          <div className="settings-section">
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>

            <button className="danger-btn" onClick={handleDeleteAccount}>
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
