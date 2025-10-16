import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from './component/Layout';
import Home from "./component/Home";
import About from './component/About';
import Courses from './component/Courses';
import Placements from './component/Placements';
import Contact from './component/Contact';
import JavaCourse from "./component/JavaCourse";
import PythonCourse from "./component/PythonCourse";
import EmbeddedCourse from "./component/EmbeddedCourse";
import Applications from "./component/Applications";  // ✅ new import
import AdminPage from "./pages/AdminPage"; 
import PrivacyPolicy from "./component/PrivacyPolicy";
import TermsOfService from "./component/TermsOfService";
import RefundPolicy from "./component/RefundPolicy";
import ScrollToTop from "./component/ScrollToTop";
import Admission from "./component/Admission";
import StudentLogin from "./component/Student-login";
import Chatbot from "./component/Chatbot";
import FloatingButtons from "./component/FloatingButtons";
import Popup from "./component/Popup";
import ScholarshipForm from "./component/ScholarshipForm";
import DemoClass from "./component/DemoClass";

function App() {


  return (
 
      <Router>
         <ScrollToTop />
         <Layout>
           <Popup /> 
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/placements" element={<Placements />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/courses/java" element={<JavaCourse />} />
          <Route path="/courses/python" element={<PythonCourse />} />
          <Route path="/courses/embedded" element={<EmbeddedCourse />} />
          <Route path="/applications" element={<Applications />} />  
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/admission" element={<Admission/>} />
          <Route path="/student-login" element={<StudentLogin />} />
          <Route path="/scholarship-form" element={<ScholarshipForm />} />
          <Route path="/demo-class" element={<DemoClass />} />
          <Route path="/courses/:embedded/demo-class" element={<DemoClass />} />
          <Route path="/courses/:java/demo-class" element={<DemoClass />} />
          <Route path="/courses/:python/demo-class" element={<DemoClass />} />
        </Routes>
         <Chatbot />
          <FloatingButtons />
        </Layout>
      </Router>
    
  )
}

export default App
