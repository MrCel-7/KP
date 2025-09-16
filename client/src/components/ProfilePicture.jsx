import { useState, useEffect, useRef } from "react";
import axios from "axios";

const ProfilePicture = ({ userId }) => {
  const [user, setUser] = useState(null);
  const inputRef = useRef(null);

  // Ambil data user
  useEffect(() => {
    if (!userId) return;
    axios
      .get(`http://localhost:5000/api/user/${userId}`)
      .then((res) => setUser(res.data))
      .catch((err) => console.error(err));
  }, [userId]);

  // Upload dengan klik foto
  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(
        `http://localhost:5000/api/user/${userId}/upload`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );
      setUser(res.data);
      if (inputRef.current) inputRef.current.value = "";
    } catch (err) {
      console.error("Upload error: ", err);
    }
  };

  // Fungsi delete
  const handleDelete = async () => {
    if (!confirm("Hapus foto?")) return;
    try {
      const res = await axios.delete(
        `http://localhost:5000/api/user/${userId}/picture`
      );
      console.log("Delete response:", res.data);
      setUser({ ...user, profilePicture: null });
      if (inputRef.current) inputRef.current.value = "";
    } catch (err) {
      console.error("Delete error: ", err);
    }
  };

  // Fungsi klik foto
  const handleImageClick = () => {
    if (inputRef.current) {
      inputRef.current.click();
    }
  };

  return (
    <div className="flex">
      <img
        src={
          user?.profilePicture
            ? `http://localhost:5000/uploads/${user.profilePicture}`
            : "default.png"
        }
        className="w-20 h-20"
        onClick={handleImageClick}
      />

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleUpload}
      />
      <button
        onClick={handleDelete}
        className="px-4 py-2 bg-red-500 h-fit mx-10 text-white rounded"
      >
        Delete
      </button>
    </div>
  );
};

export default ProfilePicture;
