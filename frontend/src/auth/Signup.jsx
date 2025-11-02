import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../assets/logo.png";
import LogoWhite from "../assets/logo-white.png";
import TeamImg from "../assets/team.png";
import axios from "axios";
import validateAuthForm from "../util/validation";

const Signup = () => {
  const [formData, setFromData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFromData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateAuthForm(formData, "signup");
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      console.log("Signup Successful", formData);
      axios
        .post("http://localhost:8081/signup", formData)
        .then((res) => {
          alert(res.data.message);
          navigate("/");
        })
        .catch((err) => {
          if (err.response && err.response.status === 400) {
            alert("User already exists! Please login instead.");
          } else {
            alert("Something went wrong. Try again later.");
          }
        });
    }
  };

  return (
    <div className="flex w-full h-screen">
      <div className="w-[50%] flex justify-center items-center">
        <div className="flex flex-col justify-center items-center">
          <img
            className="mb-3"
            src={Logo}
            width={200}
            height={200}
            alt="tcs-logo"
          />
          <h1 className="text-5xl mb-2 font-semibold">
            Welcome to CampusCheck
          </h1>
          <p className="text-[14px] text-shadow mb-5">
            Create your account to access next-gen trainee assessments built for
            growth.
          </p>
          <div className="flex flex-col justify-center items-center w-[500px] text-center">
            <h2 className="text-2xl font-semibold text-center mb-6">
              Create an Account
            </h2>

            <form onSubmit={handleSubmit} className="space-y-2 w-[90%]">
              <div>
                <h2 className="text-start mb-1 font-semibold">Full name</h2>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="w-full px-4 py-2 border border-gray-500 rounded-lg focus:ring focus:ring-blue-300"
                  required
                />
                {errors.name && (
                  <p className="text-red-500 text-sm">{errors.name}</p>
                )}
              </div>
              <div>
                <h2 className="text-start mb-1 font-semibold">Email address</h2>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className="w-full px-4 py-2 border border-gray-500 rounded-lg focus:ring focus:ring-blue-300"
                  required
                />
                {errors.email && (
                  <p className="text-red-500 text-sm">{errors.email}</p>
                )}
              </div>
              <div>
                <h2 className="text-start mb-1 font-semibold">Password</h2>

                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Password"
                  className="w-full px-4 py-2 border rounded-lg focus:ring focus:ring-blue-300"
                  required
                />
                {errors.password && (
                  <p className="text-red-500 mt-3 text-sm">{errors.password}</p>
                )}
              </div>
              <button
                type="submit"
                className="w-full mt-5 bg-primary text-secondary hover:cursor-pointer py-2 rounded-lg max-w-[400px] hover:bg-blue-700 transition"
              >
                Sign Up
              </button>
            </form>
            <p className="text-sm text-center mt-4">
              Already have an account?{" "}
              <Link to="/" className="text-blue-600 hover:underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
      <div className="w-[50%] bg-black text-white">
        <div className="flex flex-col items-center justify-center mt-20">
          <img src={LogoWhite} width={300} height={200} alt="tcs-full-logo" />
          <h2 className="mt-10 text-2xl">
            Shape Your Future with TCS — One Test at a Time.
          </h2>
          <div className="max-w-[50rem] space-y-6 text-white/60 mt-10">
            <p>
              Tata Consultancy Services (TCS) is one of the world’s leading IT
              services, consulting, and business solutions organizations — a
              company that believes in driving innovation through knowledge and
              human potential. Founded in 1968, TCS has grown from a small
              startup within the Tata Group into a global technology powerhouse
              that operates in more than 150 locations across 45+ countries.
            </p>
            <p>
              What makes TCS truly unique is its commitment to continuous
              learning and innovation. The company invests heavily in upskilling
              its associates, encouraging every trainee to explore, learn, and
              evolve through platforms like Ignite, Fresher Learning Programs,
              and Digital Learning Hubs.
            </p>
            <div className="w-full mt-10 h-100 size-fit overflow-clip">
              <img
                src={TeamImg}
                className="object-cover object-center rounded-md shadow-lg"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Signup;
