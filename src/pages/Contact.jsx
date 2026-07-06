import { useState } from 'react';
import { useToast } from '../components/Toast';

/**
 * Contact Page
 * Functional contact form and developer contact information
 */
const Contact = () => {
  const toast = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simulate form submission
    if (formData.name && formData.email && formData.message) {
      toast.success('Message Sent', 'Thank you for reaching out! I will get back to you soon.');
      setFormData({ name: '', email: '', message: '' }); // Reset form
    } else {
      toast.error('Error', 'Please fill out all fields.');
    }
  };

  return (
    <div className="page-enter">
      <div className="container contact-page">
        <header className="page-header">
          <h1>Get In Touch</h1>
          <p>Have a question or want to work together? I'd love to hear from you.</p>
        </header>

        <div className="contact-grid">
          {/* Contact Information */}
          <div className="contact-info">
            <h2>Contact Information</h2>
            <p>Feel free to reach out through the form or connect with me via social media or email.</p>
            
            <div className="contact-detail">
              <div className="contact-detail-icon">📧</div>
              <div className="contact-detail-text">
                <h4>Email</h4>
                <p>hazratumar@example.com</p>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail-icon">💼</div>
              <div className="contact-detail-text">
                <h4>LinkedIn</h4>
                <p><a href="https://linkedin.com/in/hazratumar" target="_blank" rel="noopener noreferrer">linkedin.com/in/hazratumar</a></p>
              </div>
            </div>

             <div className="contact-detail">
              <div className="contact-detail-icon">⭐</div>
              <div className="contact-detail-text">
                <h4>GitHub</h4>
                <p><a href="https://github.com/hazratumar" target="_blank" rel="noopener noreferrer">github.com/hazratumar</a></p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="How can I help you?"
                  required
                ></textarea>
              </div>

              <button type="submit" className="form-submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
