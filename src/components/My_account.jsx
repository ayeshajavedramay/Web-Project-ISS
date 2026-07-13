import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from './AuthContext';
import { fetchProfile, updateProfile, deleteProfile } from '../servicesApi/profileservice';
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';

function My_account() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    username: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    address: "",
    city: "",
    country: ""
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    document.title = "My Account - ISS";
    
    if (!user || !user.email) {
      navigate("/login");
      return;
    }

    const loadProfile = async () => {
      try {
        const response = await fetchProfile(user.email);
        if (response.status === 200) {
          setFormData(response.data);
        } else {
          setError("Failed to load profile details.");
        }
      } catch (err) {
        console.error("Error fetching profile:", err);
        setError("Unable to connect to the profile service.");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await updateProfile(formData);
      if (response.data && response.data.success) {
        alert("Your profile has been updated successfully!");
      } else {
        alert("Failed to update profile: " + (response.data.message || "Unknown error"));
      }
    } catch (err) {
      console.error("Error updating profile:", err);
      alert("An error occurred while saving your changes. Please try again.");
    }
  };

  const handleDeleteAccount = async () => {
    const confirmDelete = window.confirm(
      "WARNING: Are you sure you want to permanently delete your account? This action cannot be undone."
    );
    if (confirmDelete) {
      try {
        const response = await deleteProfile(user.email);
        if (response.data && response.data.success) {
          alert("Your account has been deleted successfully.");
          logout();
          navigate("/");
        } else {
          alert("Failed to delete account: " + (response.data.message || "Unknown error"));
        }
      } catch (err) {
        console.error("Error deleting account:", err);
        alert("An error occurred while deleting your account. Please try again.");
      }
    }
  };

  if (loading) {
    return (
      <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: 'var(--bg-dark)' }}>
        <Navbar />
        <Container className="flex-grow-1 d-flex align-items-center justify-content-center text-white">
          <div className="text-center">
            <div className="spinner-border text-warning mb-3" role="status"></div>
            <p className="fs-5">Loading your account details...</p>
          </div>
        </Container>
        <Footer />
      </div>
    );
  }

  return (
    <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: 'var(--bg-dark)' }}>
      <Navbar />
      <Container className="flex-grow-1 py-5 fade-in-up">
        <Row className="justify-content-center">
          <Col md={10} lg={8}>
            <div className="text-center mb-4">
              <h2 className="fw-bolder text-white display-6">My Account</h2>
              <p className="text-white-50">Manage your profile details and preferences</p>
            </div>

            {error && (
              <div className="alert alert-danger text-center rounded-3 shadow-sm mb-4" role="alert">
                {error}
              </div>
            )}

            {/* Profile Update Card */}
            <Card className="glass-card bg-dark border-0 shadow-lg rounded-4 overflow-hidden mb-4">
              <Card.Header className="bg-transparent border-secondary py-3">
                <h5 className="mb-0 fw-bold text-warning">Edit Profile Information</h5>
              </Card.Header>
              <Card.Body className="p-4 p-md-5">
                <Form onSubmit={handleUpdate}>
                  <h6 className="text-white-50 text-uppercase tracking-wider fw-bold mb-3 pb-2 border-bottom border-secondary">
                    Account details
                  </h6>
                  <Row className="mb-3">
                    <Col md={6} className="mb-3 mb-md-0">
                      <Form.Group>
                        <Form.Label className="text-white-50 small fw-bold">Full Name</Form.Label>
                        <Form.Control
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleChange}
                          required
                          className="py-2 px-3 rounded-3 shadow-sm"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label className="text-white-50 small fw-bold">Username</Form.Label>
                        <Form.Control
                          type="text"
                          name="username"
                          value={formData.username}
                          onChange={handleChange}
                          required
                          className="py-2 px-3 rounded-3 shadow-sm"
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Row className="mb-4">
                    <Col md={6} className="mb-3 mb-md-0">
                      <Form.Group>
                        <Form.Label className="text-white-50 small fw-bold">Email Address (Read-only)</Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          value={formData.email}
                          disabled
                          className="py-2 px-3 rounded-3 shadow-sm bg-secondary text-white border-0 opacity-75"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label className="text-white-50 small fw-bold">Phone Number</Form.Label>
                        <Form.Control
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          className="py-2 px-3 rounded-3 shadow-sm"
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <h6 className="text-white-50 text-uppercase tracking-wider fw-bold mb-3 pb-2 border-bottom border-secondary">
                    Personal & Location Info
                  </h6>
                  <Row className="mb-3">
                    <Col md={6} className="mb-3 mb-md-0">
                      <Form.Group>
                        <Form.Label className="text-white-50 small fw-bold">Date of Birth</Form.Label>
                        <Form.Control
                          type="date"
                          name="dob"
                          value={formData.dob}
                          onChange={handleChange}
                          required
                          className="py-2 px-3 rounded-3 shadow-sm"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label className="text-white-50 small fw-bold">Gender</Form.Label>
                        <Form.Select
                          name="gender"
                          value={formData.gender}
                          onChange={handleChange}
                          required
                          className="py-2 px-3 rounded-3 shadow-sm"
                        >
                          <option value="">Select Gender...</option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label className="text-white-50 small fw-bold">Full Address</Form.Label>
                    <Form.Control
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      className="py-2 px-3 rounded-3 shadow-sm"
                    />
                  </Form.Group>

                  <Row className="mb-4">
                    <Col md={6} className="mb-3 mb-md-0">
                      <Form.Group>
                        <Form.Label className="text-white-50 small fw-bold">City</Form.Label>
                        <Form.Control
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          required
                          className="py-2 px-3 rounded-3 shadow-sm"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label className="text-white-50 small fw-bold">Country</Form.Label>
                        <Form.Control
                          type="text"
                          name="country"
                          value={formData.country}
                          onChange={handleChange}
                          required
                          className="py-2 px-3 rounded-3 shadow-sm"
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Button type="submit" variant="warning" className="w-100 fw-bold py-3 rounded-pill text-dark shadow-sm fs-5">
                    Save Changes
                  </Button>
                </Form>
              </Card.Body>
            </Card>

            {/* Danger Zone Card */}
            <Card className="glass-card bg-dark border-0 shadow-lg rounded-4 overflow-hidden border-danger" style={{ borderLeft: '4px solid #dc3545' }}>
              <Card.Header className="bg-transparent border-secondary py-3">
                <h5 className="mb-0 fw-bold text-danger">Danger Zone</h5>
              </Card.Header>
              <Card.Body className="p-4">
                <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3">
                  <div>
                    <h6 className="text-white fw-bold mb-1">Delete Your Account</h6>
                    <p className="text-white-50 small mb-0">Permanently delete your profile data. This cannot be undone.</p>
                  </div>
                  <Button variant="outline-danger" onClick={handleDeleteAccount} className="fw-bold px-4 rounded-pill">
                    Delete Account
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
      <Footer />
    </div>
  );
}

export default My_account;
