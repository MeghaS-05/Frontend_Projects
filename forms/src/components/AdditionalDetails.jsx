
function AdditionalDetails({ formData, setFormData }) {
  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  }

  return (
    <div className="form-step">
      <h2>Additional Details</h2>
      <p>Just a few more details.</p>

      <label>Gender</label>
      <select
        name="gender"
        value={formData.gender}
        onChange={handleChange}
      >
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
        <option value="Prefer not to say">Prefer not to say</option>
      </select>

      <label>Date of Birth</label>
      <input
        type="date"
        name="dob"
        value={formData.dob}
        onChange={handleChange}
      />

      <label>Address</label>
      <textarea
        name="address"
        placeholder="Enter your address"
        value={formData.address}
        onChange={handleChange}
      />
    </div>
  );
}

export default AdditionalDetails;
