function PersonalDetails({formData, setFormData}){
    function handleChange(e){
        const {name,value}=e.target;

        setFormData({...formData, [name]:value});
    }

    return(
        <div className="form-step">
            <h2>Personal Details</h2>
            <p>Tell us a little about yourself.</p>
            <label>Full Name</label>
            <input type="text" name="name" placeholder="Enter your name" value={formData.name} onChange={handleChange} />
            <label>Email Address</label>
            <input type="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} />
            <label>Phone Number</label>
            <input type="tel" name="phone" placeholder="Enter your phone number" value={formData.phone} onChange={handleChange}/>
        </div>
    );
}

export default PersonalDetails;