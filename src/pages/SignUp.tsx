import Registerform from "../components/Registerform/Registerform"
import type { LoginProps, SignUpProps, ItemAdded } from "../interfaces"
import axios from "axios"
import { useNavigate } from "react-router-dom"

const SignUp = () => {
  const navigate = useNavigate()

  const handleRegister = (formData: LoginProps | SignUpProps | ItemAdded) => {
    const SignUPdata = formData as SignUpProps;
    
    const body = new FormData();
    body.append("first_name", SignUPdata.first_name);
    body.append("last_name", SignUPdata.last_name);
    body.append("user_name", SignUPdata.user_name);
    body.append("email", SignUPdata.email);
    body.append("password", SignUPdata.password);
    body.append("password_confirmation", SignUPdata.password_confirmation);
    
    if (SignUPdata.profile_image) {
      body.append("profile_image", SignUPdata.profile_image);
    }
    axios.post("https://dashboard-i552.onrender.com/api/register", body)
      .then((res) => {
        console.log("Registered successfully", res.data);
        
        const responseData = res.data.data; 
        const token = res.data.token || responseData?.token;

        if (token) {
          localStorage.setItem("userToken", token);
          localStorage.setItem("user_name", `${responseData.user.first_name} ${responseData.user.last_name}`);
          localStorage.setItem("profile_image", responseData.user.profile_image_url);
          
          navigate("/dashboard");
        }
      })
      .catch((err) => {
        if (err.response) {
          console.log("something wrong by server side", err.response.status, err.response.data);
        } else {
          console.log("Something wrong with connection", err.message);
        }
      });
  };

  return (
    <div className="content">
      <Registerform
        variant="signup"
        logo="/assets/imgs/logo.png"
        title="Sign up"
        description="Fill in the following fields to create an account."
        isSignup={true}
        inputs={[
          { type: "text", placeholder: "First Name", name: "first_name" },
          { type: "text", placeholder: "Last Name", name: "last_name" },
          { type: "email", placeholder: "Enter Your Email", name: "email" },
          { type: "password", placeholder: "Enter password", name: "password" },
          { type: "password", placeholder: "Re-enter your password", name: "password_confirmation" },
          { type: "file", name: "profile_image" }
        ]}
        submitBTN="SIGN UP"
        setdata={handleRegister}
        navigation={{
          text: "Do you have an account?",
          link: "Sign in",
          path: "/login"
        }}
      />
    </div>
  )
}

export default SignUp