const Receipt = ({ user, transaction }) => {
  const { type, amount, oldBalance, newBalance, date } = transaction;

  return (
    <div className="flex w-100 flex-col bg-white border-2 p-3 rounded-xl items-center">
      <h1 className="font-bold text-2xl pb-2">ATM Receipt</h1>

      <div className="border-t border-b border-dashed w-full py-2">
        <div className="flex justify-between">
          <span>Date:</span>
          <span>{date.toLocaleDateString()}</span>
        </div>
        <div className="flex justify-between">
          <span>Time:</span>
          <span>{date.toLocaleTimeString()}</span>
        </div>
      </div>

      <div className="border-b border-dashed w-full py-3">
        <div className="flex justify-between">
          <span>A/C:</span>
          <span>xxxx xxxx xxxx {user.accountNumber}</span>
        </div>
        <div className="flex justify-between">
          <span>Transaction:</span>
          <span className="capitalize">{type}</span>
        </div>
        <div className="flex justify-between">
          <span>Amount:</span>
          <span>{amount} Rs.</span>
        </div>
      </div>

      <div className="border-b border-dashed w-full py-3">
        <div className="flex justify-between">
          <span>Previous Balance:</span>
          <span>{oldBalance} Rs.</span>
        </div>
        <div className="flex justify-between">
          <span>Current Balance:</span>
          <span>{newBalance} Rs.</span>
        </div>
      </div>

      <div className="font-bold py-3">THANK YOU!</div>
    </div>
  );
};

export default Receipt;
