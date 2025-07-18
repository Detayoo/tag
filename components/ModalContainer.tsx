export const ModalContainer = ({
  children,
  showModal,
  closeModal,
  applyOverlay = true,
}: {
  children: any;
  showModal: boolean;
  closeModal: () => void;
  applyOverlay?: boolean;
}) => {
  return (
    <div
      className={`fixed top-0 left-0 z-[30] w-full h-[100dvh] flex justify-center items-center fast_animation ${
        showModal ? "opacity-100 visible" : "opacity-0 invisible"
      }`}
    >
      {children}
      <div
        className={`absolute top-0 left-0 w-full min-h-[102dvh] z-[50] ${
          applyOverlay && "bg-black/50"
        }`}
        onClick={closeModal}
      />
    </div>
  );
};
