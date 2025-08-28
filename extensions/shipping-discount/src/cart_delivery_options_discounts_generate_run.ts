import {
  DeliveryDiscountSelectionStrategy,
  DiscountClass,
  DeliveryInput,
  CartInput,
  CartDeliveryOptionsDiscountsGenerateRunResult,
} from "../generated/api";

export function cartDeliveryOptionsDiscountsGenerateRun(
  input: DeliveryInput
): CartDeliveryOptionsDiscountsGenerateRunResult {

  const firstGroup = input.cart.deliveryGroups[0];
  if (!firstGroup) {
    return { operations: [] };
  }
  //const cartTotal = query.cart.lines;
  console.log(JSON.stringify(input.cart.deliveryGroups), 'First Group')

  // console.log
  // for(const groupOptions of input.cart.deliveryGroups[0].deliveryOptions){
  //   console.log(JSON.stringify(groupOptions), "Group");

  // }
  const firstGroupDeliveryOption= firstGroup.deliveryOptions[0]
  const firstGroupAmount = firstGroupDeliveryOption.cost.amount;
  const firstGroupTitle = firstGroupDeliveryOption.title;
  let discount_percentage = 0;
  console.log(firstGroupAmount, firstGroupTitle);
  const correctDeliveryAmount = 5.99;
  if (firstGroupTitle?.includes('Standard Shipping') && firstGroupAmount > correctDeliveryAmount){
    console.log("Implement Logic Here")
    const discount_amount = firstGroupAmount - correctDeliveryAmount;
    console.log(discount_amount);
    discount_percentage = (discount_amount/firstGroupAmount) * 100;
    console.log(discount_percentage);

  
  // const subtotal = input.cart.lines.reduce((total, line) => {
  //   const price = parseFloat(line.cost.amountPerQuantity.amount);
  //   return total + price * line.quantity;
  // }, 0);
  // console.log("Cart subtotal:", subtotal);
  // Target each delivery option in the group
  const candidates = firstGroup.deliveryOptions.map(option => ({
    message: "Standard Shipping",
    targets: [
      {
        deliveryOption: {
          handle: option.handle,  // 👈 must target option, not just group
        },
      },
    ],
    value: {
      percentage: { value: discount_percentage }, // 100% off = free shipping
    },
  }));
  return {
    operations: [
      {
        deliveryDiscountsAdd: {
          candidates,
          selectionStrategy: DeliveryDiscountSelectionStrategy.All,
        },
      },
    ],
  };
  }else {
    return { operations: [] };
  }
  
}