import { images } from "../../assets/images";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { toast } from "react-toastify";
import * as Yup from "yup";
import { fadeIn } from "../../animations/motionVariants";
import { motion } from "framer-motion";

const ContactForm = () => {
  // -----------------------------
  //  VALIDATION SCHEMA (Yup)
  // -----------------------------
  const validationSchema = Yup.object({
    name: Yup.string()
      .min(2, "Too Short!")
      .max(50, "Too Long!")
      .required("Name is required"),
    phone_number: Yup.string()
      .matches(/^[0-9]+$/, "Only numbers allowed")
      .required("Phone number is required"),
    email: Yup.string().email("Invalid Email").required("Email is required"),
    subject: Yup.string().required("Subject is required"),
    message: Yup.string(),
  });

  // -----------------------------
  //  DEFAULT FORM VALUES
  // -----------------------------
  const initialValues = {
    name: "",
    phone_number: "",
    email: "",
    subject: "",
    message: "",
  };

  // -----------------------------
  //  SUBMIT HANDLER
  // -----------------------------
  const handleSubmit = (values, formikHelpers) => {
    console.log("Submitting:", values);
    console.log(formikHelpers);
    setTimeout(() => {
      toast.success("Message sent successfully!");
      formikHelpers.resetForm(); // Clear form fields
      formikHelpers.setSubmitting(false); // End loading state
    }, 500);
  };

  return (
    <>
      <motion.section
        className="getintouch_section"
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <div className="get_in_touch_image_container">
                <img
                  src={images.contactImage}
                  alt="contactImage"
                  className="h-100 w-100 object-fit-cover"
                />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="get_in_touch_form">
                <h2>Get In Touch</h2>
                <p className="pt-2">
                  Connect with Us Anytime for Reservations, Inquiries, and
                  Support
                </p>

                <Formik
                  initialValues={initialValues}
                  validationSchema={validationSchema}
                  onSubmit={handleSubmit}
                >
                  {({ isSubmitting }) => (
                    <Form className="mt-4">
                      <div className="row g-3">
                        {/* name  */}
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

                        {/* phone number  */}
                        <div className="col-md-6">
                          <Field
                            type="text"
                            name="phone_number"
                            className="form-control"
                            placeholder="Phone number"
                          />
                          <ErrorMessage
                            name="phone_number"
                            component="small"
                            className="text-danger"
                          />
                        </div>

                        {/* email  */}
                        <div className="col-12">
                          <Field
                            type="email"
                            name="email"
                            className="form-control"
                            placeholder="Email address"
                          />
                          <ErrorMessage
                            name="email"
                            component="small"
                            className="text-danger"
                          />
                        </div>

                        {/* Subject   */}
                        <div className="col-12">
                          <Field
                            type="text"
                            name="subject"
                            className="form-control"
                            placeholder="Subject"
                          />
                          <ErrorMessage
                            name="subject"
                            component="small"
                            className="text-danger"
                          />
                        </div>

                        {/* Message */}
                        <div className="col-12">
                          <Field
                            as="textarea"
                            name="message"
                            rows={6}
                            placeholder="Write your message"
                          />
                        </div>

                        {/* submit msg  */}
                        <div className="col-12">
                          <button
                            className="buttton_bg_black"
                            type="submit"
                            disabled={isSubmitting}
                            style={{
                              opacity: isSubmitting ? 0.6 : 1,
                              cursor: isSubmitting ? "not-allowed" : "pointer",
                            }}
                          >
                            {isSubmitting ? (
                              <span style={{ textTransform: "lowercase" }}>
                                sending message ...
                              </span>
                            ) : (
                              "SEND MESSAGE"
                            )}
                          </button>
                        </div>
                      </div>
                    </Form>
                  )}
                </Formik>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </>
  );
};

export default ContactForm;
