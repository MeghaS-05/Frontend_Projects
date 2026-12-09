function AccountDetails({formData, setFormData}){
    function handleChange(e){
        const {name, value}=e.target;

        setFormData({...formData,[name]:value});
    }

    return(
        <div className="form-step">
            <h2>Account Details</h2>
            <p>Create your account credentials</p>

            <label>Username</label>
            <input type="text" name="username" placeholder="Choose a username" value={formData.username} onChange={handleChange} />

            <label>Password</label>
            <input type="password" name="password" placeholder="Enter password" value={formData.password} onChange={handleChange} />

            <label>Confirm Password</label>
            <input type="password" name="ConfirmPassword" placeholder="Confirm Password"  value={formData.confirmPassword} onChange={handleChange}/>
        </div>
    );
}

export default AccountDetails;