function AboutUs({ onGetStarted }) {
  return (
    <div className="about-us">
      <div className="about-content">
        <h1>Paradise Nursery</h1>
        <p>
          Welcome to Paradise Nursery, your oasis of greenery! We are a family-owned
          plant shop dedicated to bringing the beauty and tranquility of nature into
          your home. From air-purifying houseplants to aromatic herbs and healing
          medicinal plants, we carefully curate every variety so you can grow your
          own little paradise. Whether you are a seasoned gardener or just starting
          your plant journey, our team is here to help you find the perfect green
          companion.
        </p>
        <button className="get-started-button" onClick={onGetStarted}>
          Get Started
        </button>
      </div>
    </div>
  );
}

export default AboutUs;
