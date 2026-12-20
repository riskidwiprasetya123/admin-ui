
import React, { useState } from "react";
import LabeledInput from "../Elements/LabeledInput";
import CheckBox from "../Elements/CheckBox";
import Button from "../Elements/Button";
import { Link } from "react-router-dom";

function FormSignIn({ onSubmit }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await onSubmit(email, password);
    } catch (err) {
      console.error(err.msg || err.message);
    }
  };

  return (
    <>
      <div className="mt-16">
        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <LabeledInput
              label="Email Address"
              id="email"
              type="email"
              placeholder="hello@example.com"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-6">
            <LabeledInput
              label="Password"
              id="password"
              type="password"
              placeholder="......"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <CheckBox
              label="Keep me signed in"
              id="status"
              type="checkbox"
              name="status"
            />
          </div>

          <Button type="submit">Login</Button>
        </form>
      </div>

      {/* Bagian Google dan Create Account tetap gunakan kode lamamu */}
    </>
  );
}

export default FormSignIn;
