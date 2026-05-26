import { useEffect, useState } from "react"
import Registerform from "../components/Registerform/Registerform"
import type { LoginProps, SignUpProps } from "../interfaces"
import axios from "axios"
import { useNavigate } from "react-router-dom"

const Login = () => {
    const navigation = useNavigate()
    
    const [data, setdata] = useState<LoginProps | SignUpProps>({
        email: "",
        password: ""
    })
useEffect(() => {
    const logInData = data as LoginProps;
    
    if (logInData.email !== "" && logInData.password !== "") {
        
        const body = {
            email: logInData.email,
            password: logInData.password
        };
        axios.post("https://dashboard-i552.onrender.com/api/login", body, {
            headers: {
                "Accept": "application/json",
                "Content-Type": "application/json"
            }
        })
.then(res => {
            const token = res.data.token || res.data.data?.token;

            if (token) {
                localStorage.setItem("userToken", token);
                localStorage.setItem("user_name", `${res.data.user.first_name} ${res.data.user.last_name}` )
                localStorage.setItem("profile_image", res.data.user.profile_image_url )
            navigation("/dashboard");
        }})
        .catch(err => {
            if (err.response) {
                console.log(err.response.data);
            }
        });
    }
}, [data, navigation]);
    return (
        <div>
            <Registerform
                variant="login"
                logo="/assets/imgs/logo.png"
                title="Sign In"
                description="Enter your credentials to access your account"
                inputs={[
                    {
                        type: "email",
                        placeholder: "Enter your email",
                        name: "email"
                    },
                    {
                        type: "password",
                        placeholder: "Enter your password",
                        name: "password"
                    }
                ]}
                submitBTN="SIGN IN"
                isSignup={false}
                setdata={setdata}
                navigation={
                    {
                        text:"Don't have an account?",
                        link: "Create one",
                        path:"/signup"
                    }
                }
            />
        </div>
    )
}

export default Login