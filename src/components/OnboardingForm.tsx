import React, { useState } from 'react';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import FileUpload from './FileUpload';
import { useNavigate } from 'react-router-dom';

const OnboardingForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    experience: '0-1 years',
    role: '',
    resume: null as File | null
  });

const navigate=useNavigate()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (file: File | null) => {
    setFormData(prev => ({ ...prev, resume: file }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Here you would normally send the data to your backend
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Name
        </label>
        <Input
          id="name"
          name="name"
          type="text"
          placeholder="Enter Your full name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full border-gray-300 rounded-md"
        />
      </div>

      <div>
        <label htmlFor="contact" className="block text-sm font-medium text-gray-700 mb-1">
          Email / Phone
        </label>
        <Input
          id="contact"
          name="contact"
          type="text"
          placeholder="Enter your email or phone number"
          value={formData.contact}
          onChange={handleChange}
          required
          className="w-full border-gray-300 rounded-md"
        />
      </div>

      <div>
        <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-1">
          Years of Experience
        </label>
        <select
          id="experience"
          name="experience"
          value={formData.experience}
          onChange={(e) => setFormData(prev => ({ ...prev, experience: e.target.value }))}
          className="w-full border border-gray-300 rounded-md p-2 text-gray-500"
        >
          <option value="0-1 years">0-1 years</option>
          <option value="1-3 years">1-3 years</option>
          <option value="3-5 years">3-5 years</option>
          <option value="5+ years">5+ years</option>
        </select>
      </div>

      <div>
        <label htmlFor="role" className="block text-sm font-medium text-gray-700 mb-1">
          Preferred Role
        </label>
        <Input
          id="role"
          name="role"
          type="text"
          placeholder="E.g., Software Engineer, Product Manager"
          value={formData.role}
          onChange={handleChange}
          required
          className="w-full border-gray-300 rounded-md"
        />
      </div>

      <div>
        <label htmlFor="resume" className="block text-sm font-medium text-gray-700 mb-1">
          Upload Resume
        </label>
        <FileUpload onChange={handleFileChange} />
      </div>

      <Button 
        type="submit" 
        className="w-full bg-jobspring-blue hover:bg-blue-800 bg-blue-700 text-white py-2 rounded-md"
        onClick={()=>navigate('/interview/candidateinterview')}
      >
        Next
      </Button>
    </form>
  );
};

export default OnboardingForm;