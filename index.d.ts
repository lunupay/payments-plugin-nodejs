
import {
  CancelablePromise
} from "mn-utils";


export interface IConfigs {
  appId: string;
  apiSecret: string;
  sandbox?: boolean;
}

export interface IPayment {
  id: string;
  status: string;
  shop_order_id: string;
  amount: string;
  currency: string;
  description: string;
  confirmation_token: string;
  created_at: string;
  expires: string;
}

export interface IRefund {
  // payment purpose (R-{order number}-{refund number}, for example: R-1254-1)
  purpose: string;

  iban: string; // IBAN (for example: GB29NWBK60161331926819)
  fiat_amount: string; // refund amount in fiat (for example: '30.53')

  /*
  a flag signaling that the return has been partially executed from
  the amount that was set in the parameters. The flag is true when
  the refund amount for the payment exceeds the payment amount.
  */
  amount_too_big: boolean;
}

export interface IWidgetOptions {
  // sandbox mode
  sandbox?: boolean;

  // payment token, which is required to initialize the widget;
  confirmationToken: string;

  /*
    The page to which the service transfers the user
    if the payment is successful.
  */
  successUrl?: string;

  /*
    The page to which the service transfers the user
    if the payment is canceled.
  */
  cancelUrl?: string;
  enableLunuGift?: boolean;
}

export interface IRequestOptions {
  idempotenceKey?: string;
}

export interface ILunuApiInstanse {
  createPayment: (params: {
    // customer email (optional, required for refund)
    email: string;

    // shop order id
    shopOrderId: string;

    // order amount
    amount: string;

    // amount of shipping
    amountOfShipping: string;

    // Callback URL to notify your system of payment status
    callbackUrl: string;

    // Brief description of the order
    description?: string;

    // Payment expiration date in RFC3339
    expires?: string;
  }, options?: IRequestOptions) => CancelablePromise<IPayment>;

  getPaymentById: (paymentId: string) => CancelablePromise<IPayment>;

  getPaymentByToken: (confirmationToken: string) => CancelablePromise<IPayment>;

  createRefund: (params: {
    paymentId: string; // payment ID
    amount: string; // refund amount in fiat

    /*
      customer email;
      A link will be sent to this customer email for the refund procedure.
    */
    email: string;
  }, options?: IRequestOptions) => CancelablePromise<IRefund>;

  getPaymentWidgetUrl: (params: IWidgetOptions) => string;
}

export interface ILunuAPI {
  (configs: IConfigs): ILunuApiInstanse;
  generateIdempotencyKey: () => string;
}


declare const LunuAPI: ILunuAPI;
export default LunuAPI;
