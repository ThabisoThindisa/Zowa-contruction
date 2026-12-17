import React from "react";
import { Link } from "react-router-dom";
import ArrowIcon from "../components/ArrowIcon.jsx";
import PageHero, { Eyebrow } from "../components/PageHero.jsx";
import ProfileImage from "../../images/Header images/landscape-puddle-water-grassy-field-with-dried-brown-trees-side.jpg"

export default function ProfilePage() {
  return (
    <>
      <PageHero
        eyebrow="My Profile"
        title={<>A good place<br />to start.</>}
        description="Welcome to the Zowa profile page. View and manage your account information and activities."
        image={ProfileImage}
      />
      <section className="profile-section page-width">
        <div>
          <Eyebrow>YOUR PROFILE</Eyebrow>
          <h2>Built around<br /><span>good work.</span></h2>
        </div>
        <div className="profile-card">
          <span className="profile-avatar" aria-hidden="true">Z</span>
          <div>
            <h3>Welcome to </h3>
            <p>This profile page is a static overview. Get in touch with our team to learn more about our work.</p>
            <Link className="text-link" to="/contact">Contact our team <ArrowIcon /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
