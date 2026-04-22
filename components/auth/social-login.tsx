import { FaApple } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { Button } from "../ui/button";
import { Field, FieldSeparator } from "../ui/field";

const SocialLogin = () => {
  return (
    <>
      <Field>
        <Button variant="outline" type="button">
          <FaApple />
          Login with Apple
        </Button>
        <Button variant="outline" type="button">
          <FcGoogle />
          Login with Google
        </Button>
      </Field>
      <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
        Or continue with
      </FieldSeparator>
    </>
  );
};

export default SocialLogin;
