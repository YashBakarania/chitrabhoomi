import ArrowRight3Img from "../../../assets/images/icon/arrow-right3.svg";
import emailjs from "@emailjs/browser";
import { useForm } from "react-hook-form";
import Field from "../../common/Field";
import { useState } from "react";

function MessageForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const [buttonText, setButtonText] = useState("Send message");
  const [isButtonDisabled, setIsButtonDisabled] = useState(false);

  const submitForm = (formData) => {
    setButtonText("Sending Response...");
    setIsButtonDisabled(true);

    const templateParams = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
    };

    console.log("Submit Form Data = ", formData);
    emailjs
      .send(import.meta.env.VITE_SERVICE_ID, import.meta.env.VITE_TEMPLATE_ID, templateParams, {
        publicKey: import.meta.env.VITE_PUBLIC_KEY_ID,
      })
      .then(
        (response) => {
          console.log("SUCCESS!", response.status, response.text);
          setButtonText("Message Sent Successfully");
          setTimeout(() => {
            setButtonText("Send message");
            setIsButtonDisabled(false);
          }, 5000);
          // Reset form fields using React Hook Form
          reset({
            name: '',
            email: '',
            phone: '',
            message: ''
          });
        },
        (err) => {
          console.log("FAILED...", err);
          setButtonText("Send message");
          setIsButtonDisabled(false);
        }
      );
  };

  return (
    <form onSubmit={handleSubmit(submitForm)}>
      <div className="aximo-form-field">
        <Field error={errors.name}>
          <input
            {...register("name", { required: "Name is required." })}
            type="text"
            name="name"
            id="name"
            placeholder="Your Name"
          />
        </Field>
      </div>
      <div className="aximo-form-field">
        <Field error={errors.email}>
          <input
            {...register("email", { required: "Email is required." })}
            type="email"
            name="email"
            id="email"
            placeholder="Your email address"
          />
        </Field>
      </div>
      <div className="aximo-form-field">
        <input
          type="tel"
          placeholder="Your phone number"
          {...register("phone", {
            required: "Phone is required.",
            pattern: {
              value: /^[0-9]+$/,
              message: "Please enter only numbers."
            }
          })}
          onKeyPress={(e) => {
            if (!/[0-9]/.test(e.key)) {
              e.preventDefault();
            }
          }}
        />
      </div>
      <div className="aximo-form-field">
        <textarea
          name="textarea"
          placeholder="Write your message here..."
          {...register("message", { required: "Message is required." })}
        ></textarea>
      </div>
      <button id="aximo-submit-btn" type="submit" disabled={isButtonDisabled}>
        {buttonText}
        <span>
          <img src={ArrowRight3Img} alt="ArrowRight3Img" />
        </span>
      </button>
    </form>
  );
}

export default MessageForm;
