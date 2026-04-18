import Joi from "joi";

const passwordSchema = Joi.string().required();

export const validateSignUp = (data) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: passwordSchema.required(),
    confirmPassword: Joi.string()
      .valid(Joi.ref("password"))
      .required()
      .messages({
        "any.only": "Passwords do not match",
      }),
    firstName: Joi.string().required().min(2),
    lastName: Joi.string().allow("", null),
  });

  return schema.validate(data);
};

export const validateSignIn = (data) => {
  const schema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  });

  return schema.validate(data);
};

export const validatePasswordReset = (data) => {
  const schema = Joi.object({
    token: Joi.string().required(),
    email: Joi.string().email().required(),
    newPassword: passwordSchema.required(),
    confirmPassword: Joi.string()
      .valid(Joi.ref("newPassword"))
      .required()
      .messages({
        "any.only": "Passwords do not match",
      }),
  });

  return schema.validate(data);
};
