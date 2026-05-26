import { XIcon } from "lucide-react";

type OtpModalProps = {
  otp: string;
  submitting: boolean;
  setOtp: (value: string) => void;
  setOtpModal: (value: string | null) => void;
  handleComplete: () => void;
};

const OtpModal = ({
  otp,
  submitting,
  setOtp,
  setOtpModal,
  handleComplete,
}: OtpModalProps) => {
  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-app-cream/80 backdrop-blur"
        onClick={() => setOtpModal(null)}
      />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-app-green">
              Verify Delivery OTP
            </h2>
            <button
              className="rounded-lg p-2 hover:bg-app-cream"
              onClick={() => setOtpModal(null)}
            >
              <XIcon className="size-5" />
            </button>
          </div>
          <input
            value={otp}
            maxLength={6}
            placeholder="Enter customer OTP"
            className="w-full rounded-xl border border-app-border px-4 py-3 text-center text-lg font-semibold tracking-[0.4em] outline-none focus:border-app-green"
            onChange={(event) => setOtp(event.target.value)}
          />
          <button
            disabled={!otp || submitting}
            className="mt-5 w-full rounded-xl bg-app-green py-3 font-semibold text-white hover:bg-app-green-light disabled:opacity-50"
            onClick={handleComplete}
          >
            {submitting ? "Completing..." : "Complete Delivery"}
          </button>
        </div>
      </div>
    </>
  );
};

export default OtpModal;
