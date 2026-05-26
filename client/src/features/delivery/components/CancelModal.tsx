import { XIcon } from "lucide-react";

type CancelModalProps = {
  cancelReason: string;
  submitting: boolean;
  setCancelReason: (value: string) => void;
  setCancelModal: (value: string | null) => void;
  handleCancel: () => void;
};

const CancelModal = ({
  cancelReason,
  submitting,
  setCancelReason,
  setCancelModal,
  handleCancel,
}: CancelModalProps) => {
  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-app-cream/80 backdrop-blur"
        onClick={() => setCancelModal(null)}
      />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-app-green">
              Cancel Delivery
            </h2>
            <button
              className="rounded-lg p-2 hover:bg-app-cream"
              onClick={() => setCancelModal(null)}
            >
              <XIcon className="size-5" />
            </button>
          </div>
          <textarea
            value={cancelReason}
            rows={4}
            placeholder="Reason for cancellation"
            className="w-full resize-none rounded-xl border border-app-border px-4 py-3 text-sm outline-none focus:border-app-green"
            onChange={(event) => setCancelReason(event.target.value)}
          />
          <button
            disabled={submitting}
            className="mt-5 w-full rounded-xl bg-red-600 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
            onClick={handleCancel}
          >
            {submitting ? "Cancelling..." : "Cancel Delivery"}
          </button>
        </div>
      </div>
    </>
  );
};

export default CancelModal;
