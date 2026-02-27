// 1. Custom form Validation
// import { useState } from "react";

// const BookingForm = () => {
//   const [bookingFormData, setBookingFormData] = useState({
//     name: "",
//     phone_number: "",
//     persons: "1 Person",
//     date: "",
//     time: "",
//     specialRequests: "",
//   });

//   const [errors, setErrors] = useState({});

//   const handleChange = (e) => {
//     setBookingFormData({
//       ...bookingFormData,
//       [e.target.name]: e.target.value,
//     });

//     // Clear error when user types
//     setErrors({
//       ...errors,
//       [e.target.name]: "",
//     });
//   };

//   const validate = () => {
//     const newErrors = {};

//     if (!bookingFormData.name.trim()) {
//       newErrors.name = "Name is required";
//     }

//     if (!bookingFormData.phone_number.trim()) {
//       newErrors.phone_number = "Phone number is required";
//     } else if (!/^\d{10}$/.test(bookingFormData.phone_number)) {
//       newErrors.phone_number = "Enter a valid phone number (10 digits)";
//     }

//     if (!bookingFormData.date) {
//       newErrors.date = "Please select a date";
//     }

//     if (!bookingFormData.time) {
//       newErrors.time = "Please select a time";
//     }

//     return newErrors;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const validationErrors = validate();
//     setErrors(validationErrors);

//     if (Object.keys(validationErrors).length > 0) return;

//     console.log("Form Submitted", bookingFormData);
//   };

//   return (
//     <div
//       className="contact_form h-100"
//     >
//       <form onSubmit={handleSubmit}>
//         <div className="row g-4">
//           {/* Name */}
//           <div className="col-md-6">
//             <input
//               type="text"
//               name="name"
//               className="form-control"
//               placeholder="Your name"
//               value={bookingFormData.name}
//               onChange={handleChange}
//             />
//             {errors.name && (
//               <small className="text-danger">{errors.name}</small>
//             )}
//           </div>

//           {/* Phone */}
//           <div className="col-md-6">
//             <input
//               type="tel"
//               name="phone_number"
//               className="form-control"
//               placeholder="Phone Number"
//               value={bookingFormData.phone_number}
//               onChange={handleChange}
//             />
//             {errors.phone_number && (
//               <small className="text-danger">{errors.phone_number}</small>
//             )}
//           </div>

//           {/* Persons */}
//           <div className="col-md-4">
//             <select
//               className="form-select"
//               name="persons"
//               value={bookingFormData.persons}
//               onChange={handleChange}
//             >
//               <option value="1 Person">1 Person</option>
//               <option value="2 Person">2 Person</option>
//               <option value="3 Person">3 Person</option>
//               <option value="4 Person">4 Person</option>
//             </select>
//           </div>

//           {/* Date */}
//           <div className="col-md-4">
//             <input
//               type="date"
//               className="form-control"
//               name="date"
//               value={bookingFormData.date}
//               onChange={handleChange}
//             />
//             {errors.date && (
//               <small className="text-danger">{errors.date}</small>
//             )}
//           </div>

//           {/* Time */}
//           <div className="col-md-4">
//             <input
//               type="time"
//               className="form-control"
//               name="time"
//               value={bookingFormData.time}
//               onChange={handleChange}
//             />
//             {errors.time && (
//               <small className="text-danger">{errors.time}</small>
//             )}
//           </div>

//           {/* Special Requests */}
//           <div className="col-12">
//             <textarea
//               name="specialRequests"
//               rows={4}
//               className="form-control"
//               placeholder="Special Requests"
//               value={bookingFormData.specialRequests}
//               onChange={handleChange}
//             />
//           </div>

//           {/* Submit */}
//           <div className="col-12">
//             <div className="d-flex align-items-center justify-content-center">
//               <button type="submit" className="buttton_bg_black border-0">
//                 BOOK A TABLE
//               </button>
//             </div>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default BookingForm;

// 2. Formik + Yup validation
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";

/**
 * BookingForm Component
 * - Handles booking reservations with validation
 * - Uses Formik (form handling) + Yup (validation)
 * - Displays success toast & form loading state
 */

const BookingForm = () => {
  // -----------------------------
  //  VALIDATION SCHEMA (Yup)
  // -----------------------------
  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),

    // Accept digits only, 10 characters
    phone_number: Yup.string()
      .matches(/^[0-9]{10}$/, "Phone must be 10 digits")
      .required("Phone number is required"),
    
    persons: Yup.string().required("Please select number of persons"),

    date: Yup.string().required("Please select a date"),
    time: Yup.string().required("Please select a time"),

    specialRequests: Yup.string(),
  });

  // -----------------------------
  //  DEFAULT FORM VALUES
  // -----------------------------
  const initialValues = {
    name: "",
    phone_number: "",
    persons: "1 Person",
    date: "",
    time: "",
    specialRequests: "",
  };

  // -----------------------------
  //  SUBMIT HANDLER
  // -----------------------------
  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log("Submitting:", values);

    setTimeout(() => {
      toast.success("Table booked successfully!");
      resetForm(); // Clear form fields
      setSubmitting(false); // End loading state
    }, 500);
  };

  return (
    <div className="contact_form h-100">
      {/* 
        Formik wrapper:
        - Connects initial values
        - Applies validation schema
        - Handles form submission
      */}
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form>
            <div className="row g-4">
              {/* ----------------------
                  NAME FIELD
              ---------------------- */}
              <div className="col-md-6">
                <Field
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Your name"
                />
                <ErrorMessage
                  name="name"
                  component="small"
                  className="text-danger"
                />
              </div>

              {/* ----------------------
                  PHONE NUMBER FIELD
              ---------------------- */}
              <div className="col-md-6">
                <Field
                  type="tel"
                  name="phone_number"
                  className="form-control"
                  placeholder="Phone Number"
                />
                <ErrorMessage
                  name="phone_number"
                  component="small"
                  className="text-danger"
                />
              </div>

              {/* ----------------------
                  PERSON SELECT DROPDOWN
              ---------------------- */}
              <div className="col-md-4">
                <Field as="select" name="persons" className="form-select">
                  <option value="1 Person">1 Person</option>
                  <option value="2 Person">2 Person</option>
                  <option value="3 Person">3 Person</option>
                  <option value="4 Person">4 Person</option>
                </Field>
                <ErrorMessage
                  name="persons"
                  component="small"
                  className="text-danger"
                />
              </div>

              {/* ----------------------
                  DATE FIELD
              ---------------------- */}
              <div className="col-md-4">
                <Field type="date" name="date" className="form-control" />
                <ErrorMessage
                  name="date"
                  component="small"
                  className="text-danger"
                />
              </div>

              {/* ----------------------
                  TIME FIELD
              ---------------------- */}
              <div className="col-md-4">
                <Field type="time" name="time" className="form-control" />
                <ErrorMessage
                  name="time"
                  component="small"
                  className="text-danger"
                />
              </div>

              {/* ----------------------
                  SPECIAL REQUESTS
              ---------------------- */}
              <div className="col-12">
                <Field
                  as="textarea"
                  name="specialRequests"
                  rows={4}
                  className="form-control"
                  placeholder="Special Requests"
                />
              </div>

              {/* ----------------------
                  SUBMIT BUTTON
              ---------------------- */}
              <div className="col-12">
                <div className="d-flex align-items-center justify-content-center">
                  <button
                    type="submit"
                    className="buttton_bg_black border-0"
                    disabled={isSubmitting}
                    style={{ opacity: isSubmitting ? 0.6 : 1 }}
                  >
                    {/* Dynamically change button text */}
                    {isSubmitting ? "Booking..." : "BOOK A TABLE"}
                  </button>
                </div>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default BookingForm;
