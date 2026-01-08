import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Redirect } from "react-router-dom";
import { register } from "../features/auth/authSlice";
import Toastify from "toastify-js";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const { token, loading } = useSelector((state) => state.auth);

  const handleOnSubmitRegister = async (e) => {
    e.preventDefault();
    const resultAction = await dispatch(register({ email, password }));
    if (register.fulfilled.match(resultAction)) {
      const user = email.split("@")[0];
      Toastify({
        text: `Welcome ${user}`,
        backgroundColor: "linear-gradient(to right, #00b09b, #96c93d)",
      }).showToast();
    } else {
      const errorMsg = resultAction.payload?.err;
      const finalMsg = Array.isArray(errorMsg) ? errorMsg.join(", ") : (errorMsg || "Registration failed");
      Toastify({
        text: finalMsg,
        backgroundColor: "linear-gradient(to right, #ff5f6d, #ffc371)",
      }).showToast();
    }
  };

  if (token) {
    return <Redirect to="/" />;
  }

  return (
    <div className="container">
      <div className="d-flex justify-content-center h-100">
        <div className="card login">
          <div className="card-header">
            <h3><i className="fas fa-user-plus"></i> Register</h3>
          </div>
          <div className="card-body">
            <form onSubmit={handleOnSubmitRegister}>
              <div className="input-group form-group">
                <div className="input-group-prepend">
                  <span className="input-group-text"><i className="fas fa-user"></i></span>
                </div>
                <input
                  type="email"
                  className="form-control"
                  placeholder="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="input-group form-group">
                <div className="input-group-prepend">
                  <span className="input-group-text"><i className="fas fa-key"></i></span>
                </div>
                <input
                  type="password"
                  className="form-control"
                  placeholder="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <button type="submit" className="btn btn-success" disabled={loading}>
                  {loading ? (
                    <><span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span> Loading...</>
                  ) : (
                    <><i className="fas fa-user-plus"></i> Register</>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}