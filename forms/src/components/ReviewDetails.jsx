
function ReviewDetails({ formData }) {
  return (
    <div className="form-step review">
      <h2>Review Your Details</h2>
      <p>Please verify your information before submitting.</p>

      <h3>Personal Information</h3>
      <p>Name: {formData.name}</p>
      <p>Email: {formData.email}</p>
      <p>Phone: {formData.phone}</p>

      <h3>Account Information</h3>
      <p>Username: {formData.username}</p>

      <h3>Additional Information</h3>
      <p>Gender: {formData.gender}</p>
      <p>Date of Birth: {formData.dob}</p>
      <p>Address: {formData.address}</p>
    </div>
  );
}

export default ReviewDetails;
