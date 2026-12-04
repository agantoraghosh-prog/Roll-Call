import { useState } from "react";
import { CR_PASSWORDS, useApp } from "../../context/appContextData";

export default function CrProfile() {
  const { state, setState, setAuth } = useApp();
  const [name, setName] = useState(state.crProfile?.name || "Class Representative");
  const [roll, setRoll] = useState(state.crProfile?.roll || "");
  const [email, setEmail] = useState(state.crProfile?.email || "");
  const [contact, setContact] = useState(state.crProfile?.contact || "");
  const [showPass, setShowPass] = useState(false);

  const crPassword = CR_PASSWORDS[state.selectedDept] || "cse123";

  const handleSave = (e) => {
    e.preventDefault();
    const updatedProfile = {
      name: name.trim(),
      roll: roll.trim(),
      email: email.trim(),
      contact: contact.trim(),
    };
    setState((prev) => ({
      ...prev,
      crProfile: { ...prev.crProfile, ...updatedProfile },
    }));
    setAuth((prev) =>
      prev?.role === "cr"
        ? { ...prev, user: { ...prev.user, name: updatedProfile.name } }
        : prev
    );
    alert("CR profile updated successfully!");
  };

  return (
    <>
      <div className="section-header">
        <h2>CR Profile</h2>
      </div>

      <div className="form-card profile-card">
        <div className="profile-banner">
          <div className="avatar"><i className="fa-solid fa-user-tie"></i></div>
          <div>
            <h3>{state.crProfile?.name || "Class Representative"}</h3>
            <p className="muted">Authorized Class Representative · {state.selectedDept}</p>
          </div>
        </div>

        <form onSubmit={handleSave}>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Roll Number</label>
              <input type="text" value={roll} onChange={(e) => setRoll(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>Contact Number</label>
              <input type="text" value={contact} onChange={(e) => setContact(e.target.value)} required />
            </div>
            <div className="form-group full-span">
              <label>CR Password <small className="muted">(Configured per Department — Read Only)</small></label>
              <div className="input-with-btn">
                <input type={showPass ? "text" : "password"} value={crPassword} readOnly />
                <button type="button" className="btn-icon" onClick={() => setShowPass(!showPass)} title="Show/Hide Password">
                  <i className={`fa-solid ${showPass ? "fa-eye-slash" : "fa-eye"}`}></i>
                </button>
              </div>
            </div>
          </div>
          <button type="submit" className="btn-primary">Save Profile Changes</button>
        </form>
      </div>
    </>
  );
}
