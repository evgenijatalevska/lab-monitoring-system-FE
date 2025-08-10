function About() {
  return (
    <div className="main-content">
      <h1>About This App</h1>

      <div className="about-section">
        <h2>Description</h2>
        <p>
          This Monitoring Lab System is designed to help you easily track and manage lab devices, their status updates, and historical changes. It provides a user-friendly dashboard and comprehensive device history to keep your lab operations efficient and transparent.
        </p>

        <h2>Technologies Used</h2>
        <ul>
          <li><strong>Frontend:</strong> React with Vite</li>
          <li><strong>Backend:</strong> ASP.NET Core Web API</li>
          <li><strong>Database:</strong> PostgreSQL</li>
        </ul>

        <h2>Features</h2>
        <ul>
          <li>View and manage all lab devices from a centralized dashboard.</li>
          <li>Add, edit, and delete devices with real-time updates.</li>
          <li>Automatic tracking of device history and status changes.</li>
          <li>Clean and responsive UI for easy navigation.</li>
        </ul>
      </div>
    </div>
  );
}

export default About;
