import React, { useState } from "react";
import "./CandidateForm.css";
import { PersonalInfo } from "./StepOfForm/PersonalInfo";
import { ServiceDetails } from "./StepOfForm/ServiceDetails";
import { AvailabilitySalary } from "./StepOfForm/AvailabilitySalary";
import { BankTrust } from "./StepOfForm/BankTrust";
import { ReviewSubmit } from "./StepOfForm/ReviewSubmit";
import { ProgressBar } from "./ProgressBar";
import { BackNavigation } from "../JobComponents/JobBackNavigation/BackNavigation";

const CandidateForm = () => {
  const [step, setStep] = useState(1);
  const [personal, setPersonal] = useState({});
  const [ServiceDetail, setServiceDetail] = useState({});
  const [Availability, setAvailability] = useState({});
  const [Bank, setBank] = useState({});

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <>
      <BackNavigation />
      <main className="form-wrapper">
        <section className="form-card">
          <header>
            <h1>Job Application Form</h1>
          </header>

          <ProgressBar step={step} />

          {step === 1 && (
            <PersonalInfo
              data={personal}
              setdata={setPersonal}
              nextStep={nextStep}
            />
          )}

          {step === 2 && (
            <ServiceDetails
              data={ServiceDetail}
              setdata={setServiceDetail}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}

          {step === 3 && (
            <AvailabilitySalary
              data={Availability}
              setdata={setAvailability}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}

          {step === 4 && (
            <BankTrust
              data={Bank}
              setdata={setBank}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}

          {step === 5 && (
            <ReviewSubmit
              personal={personal}
              prevStep={prevStep}
              ServiceDetail={ServiceDetail}
              Availability={Availability}
              Bank={Bank}
            />
          )}
        </section>
      </main>
    </>
  );
};

export { CandidateForm };
