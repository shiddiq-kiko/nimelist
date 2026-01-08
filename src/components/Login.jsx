import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, Redirect } from "react-router-dom";
import { login } from "../features/auth/authSlice";
import Toastify from "toastify-js";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const { token, loading } = useSelector((state) => state.auth);

  const handleOnSubmitLogin = async (e) => {
    e.preventDefault();
    const resultAction = await dispatch(login({ email, password }));
    if (login.fulfilled.match(resultAction)) {
      const user = email.split("@")[0];
      Toastify({
        text: `Welcome ${user}`,
        backgroundColor: "linear-gradient(to right, #00b09b, #96c93d)",
      }).showToast();
    } else {
      Toastify({
        text: resultAction.payload?.err || "Login failed",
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
            <h3><i className="fas fa-user"></i> Login</h3>
          </div>
          <div className="card-body">
            <form onSubmit={handleOnSubmitLogin}>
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
                    <><i className="fas fa-sign-in-alt"></i> Login</>
                  )}
                </button>
              </div>
              <div>
                <Link to="/register" className="btn btn-link text-light">
                  Don't have an account? Register
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}