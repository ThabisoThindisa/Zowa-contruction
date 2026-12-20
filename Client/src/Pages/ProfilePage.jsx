import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ArrowIcon from "../components/ArrowIcon.jsx";
import PageHero, { Eyebrow } from "../components/PageHero.jsx";
import ProfileImage from "../../images/Header images/landscape-puddle-water-grassy-field-with-dried-brown-trees-side.jpg"
import { getUserId } from "../utils/auth.js";
import { getUserBOQ, getUserInfo } from "../Helper/helperFunctions.js";
import "../css/ProjectCostGrid.css";


export default function ProfilePage() {

  //Used to retrive user information
  const userId = getUserId();
  const [profileUser, setProfileUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(userId));
  const [error, setError] = useState("");

  //Retrive the  service Request
  const [serviceRequests, setServiceRequests] = useState([]);
  const [BOQloading, setBOQLoading] = useState(Boolean(userId));
  const [BOQerror, setBOQError] = useState("");

  //Get the requested user BOQ
  useEffect(() => {
    return getUserBOQ(
      userId,
      setServiceRequests,
      setBOQLoading,
      setBOQError
    );
  }, [userId]);


  //Retrieve the current user
  useEffect(() => {
    return getUserInfo(userId,
      setProfileUser,
      setLoading,
      setError)
  }, [userId]);

  const userName = profileUser
    ? `${profileUser.u_first_name} ${profileUser.u_last_name}`.trim()
    : "Zowa user";
  const avatarInitial = profileUser?.u_first_name?.charAt(0).toUpperCase() || "Z";


  return (
    <>
      <PageHero
        eyebrow="My Profile"
        title={<>A good place<br />to start.</>}
        description="Welcome to the Zowa profile page. View and manage your account information and activities."
        image={ProfileImage}
      />
      <section className="profile-section profile-summary page-width">
        <div>
          <Eyebrow>YOUR PROFILE</Eyebrow>
          <h2>Built around<br /><span>good work.</span></h2>
        </div>
        <div className="profile-card">
          <span className="profile-avatar" aria-hidden="true">{avatarInitial}</span>
          <div>
            {loading ? (
              <p role="status">Loading profile...</p>
            ) : error ? (
              <p role="alert">{error}</p>
            ) : profileUser ? (
              <>
                <h1>Welcome {userName}</h1>
                <h3>Email: {profileUser.u_email}</h3>
                <h3>Phone: {profileUser.u_phone || "Not provided"}</h3>
                <h3>Role: {profileUser.u_role}</h3>
                <h3>Account Status: {profileUser.u_account_status}</h3>
                <Link className="text-link" to="/contact">Contact our team <ArrowIcon /></Link>
              </>
            ) : (
              <>
                <h3>You’re not signed in.</h3>
                <p>Sign in to view your account profile.</p>
                <Link className="text-link" to="/login">Sign in <ArrowIcon /></Link>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="project-cost-section my-boq-section" aria-labelledby="my-boq-title">
        <div className="project-cost-header">
          <span className="section-eyebrow">YOUR ACCOUNT</span>
          <h2 id="my-boq-title">Service Requests</h2>
          <p>View the details and current status of requests submitted to Zowa.</p>
        </div>
        {BOQloading ? (
          <div className="my-boq-state" role="status">Loading your service requests...</div>
        ) : BOQerror ? (
          <div className="my-boq-state my-boq-state--error" role="alert">{BOQerror}</div>
        ) : !userId ? (
          <div className="my-boq-state">
            <p>Sign in to view your service requests.</p>
            <Link className="my-boq-action" to="/login">Sign in</Link>
          </div>
        ) : serviceRequests.length === 0 ? (
          <div className="my-boq-state">
            <p>You haven't submitted any service requests yet.</p>
            <Link className="my-boq-action" to="/Service_Invoice">Create a request</Link>
          </div>
        ) : (
          <div className="project-cost-grid">
            {serviceRequests.map((request) => (
              <article className="project-cost-card my-boq-card" key={request.RequestID}>
                <div className="my-boq-card-heading">
                  <div>
                    <span className="my-boq-card-eyebrow">Request #{request.RequestID}</span>
                    <h3>{request.RequestTitle || "Service request"}</h3>
                  </div>
                  <span className="my-boq-status">{request.RequestStatus || "Pending"}</span>
                </div>
                <dl className="my-boq-details">
                  <div>
                    <dt>Service</dt>
                    <dd>{request.service_name || `Service ${request.service_id}`}</dd>
                  </div>
                  <div>
                    <dt>Location</dt>
                    <dd>{request.RequestLocation || "Not specified"}</dd>
                  </div>
                  {request.service_category && (
                    <div>
                      <dt>Category</dt>
                      <dd>{request.service_category}</dd>
                    </div>
                  )}
                </dl>
                {(request.RequestDescription || request.service_description) && (
                  <p className="my-boq-description">
                    {request.RequestDescription || request.service_description}
                  </p>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
