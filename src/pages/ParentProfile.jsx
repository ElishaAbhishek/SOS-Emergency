import React, { useState } from 'react';
import './ParentProfile.css';

export default function ParentProfile() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    bloodGroup: '',
    conditions: '',
    doctorName: '',
    doctorPhone: '',
    hospitalName: '',
    neighborContact: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Saved Profile:', formData);
    alert('Medical & Emergency Details Saved Successfully!');
  };

  return (
    <div className="profile-container">
      <h2>Parent Health & Emergency Profile</h2>
      <form onSubmit={handleSubmit} className="profile-form">
        
        <div className="form-group">
          <label>Parent Name:</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="e.g. Ramesh Sharma" required />
        </div>

        <div className="form-group">
          <label>Parent Phone Number:</label>
          <input type="text" name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX" required />
        </div>

        <div className="form-group">
          <label>Blood Group:</label>
          <input type="text" name="bloodGroup" value={formData.bloodGroup} onChange={handleChange} placeholder="e.g. O+ve" />
        </div>

        <div className="form-group">
          <label>Medical Conditions / Allergies:</label>
          <input type="text" name="conditions" value={formData.conditions} onChange={handleChange} placeholder="e.g. Diabetes, Hypertension" />
        </div>

        <div className="form-group">
          <label>Primary Doctor Name:</label>
          <input type="text" name="doctorName" value={formData.doctorName} onChange={handleChange} placeholder="e.g. Dr. K. V. Rao" />
        </div>

        <div className="form-group">
          <label>Doctor Phone Number:</label>
          <input type="text" name="doctorPhone" value={formData.doctorPhone} onChange={handleChange} placeholder="Doctor's Phone" />
        </div>

        <div className="form-group">
          <label>Preferred Hospital Name & Address:</label>
          <input type="text" name="hospitalName" value={formData.hospitalName} onChange={handleChange} placeholder="e.g. Apollo Hospital, Jubilee Hills" />
        </div>

        <div className="form-group">
          <label>Trusted Neighbor / Local Contact:</label>
          <input type="text" name="neighborContact" value={formData.neighborContact} onChange={handleChange} placeholder="Name & Phone Number" />
        </div>

        <button type="submit" className="save-button">Save Details</button>
      </form>
    </div>
  );
}