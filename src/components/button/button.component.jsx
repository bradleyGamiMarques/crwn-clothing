import './button.styles.scss';

const BUTTON_TYPE_CLASSES = {
  google: 'google-sign-in',
  inverted: 'inverted',
};
const Button = ({ children, buttonOptions }) => {
  return (
    <button
      className={`button-container ${BUTTON_TYPE_CLASSES[buttonOptions.variant]}`}
      type={buttonOptions.type}
    >
      {children}
    </button>
  );
};

export default Button;
