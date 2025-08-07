import React from "react";
import styled from "styled-components";
import Logo from "../assets/X.gif";

function Register() {
    const handleSubmit = (event) => {
        event.preventDefault();
        alert("Registered Successfully!");
    };

    const handleChange = (event) => {
        // handle field changes here
    };

    return (
        <FormContainer>
            <div className="brand">
                <img src={Logo} alt="X" />
                <h1>Ecoswap</h1>
            </div>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Username"
                    name="username"
                    onChange={handleChange}
                />
                <input
                    type="email"
                    placeholder="Email"
                    name="email"
                    onChange={handleChange}
                />
                <input
                    type="password"
                    placeholder="Password"
                    name="password"
                    onChange={handleChange}
                />
                <input
                    type="password"
                    placeholder="Confirm Password"
                    name="confirmPassword"
                    onChange={handleChange}
                />
                <button type="submit">Create Account</button>
            </form>
        </FormContainer>
    );
}

const FormContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;

    .brand {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-bottom: 1rem;

        img {
            height: 90px;
        }

        h1 {
            margin: 0.5rem 0;
            color: #38883a;
        }
    }

    form {
        display: flex;
        flex-direction: column;
        gap: 0.8rem;
        width: 100%;

        input {
            padding: 0.75rem;
            border: 1.5px solid #38883a;
            border-radius: 8px;
            font-size: 1rem;
            outline: none;

            &:focus {
                border-color: rgb(92, 184, 162);
            }
        }

        button {
            margin-top: 1rem;
            padding: 0.75rem;
            background-color: #38883a;
            color: white;
            font-weight: bold;
            border: none;
            border-radius: 8px;
            cursor: pointer;

            &:hover {
                background-color: rgb(92, 184, 162);
                color: black;
            }
        }
    }
`;

export default Register;
