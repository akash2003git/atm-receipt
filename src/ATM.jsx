import { useState } from "react";
import Receipt from "./Receipt";
import emailjs from "@emailjs/browser";

const initialUsers = [
  {
    id: 1,
    name: "John",
    accountNumber: "1234",
    pin: "1111",
    balance: 1000,
  },
  {
    id: 2,
    name: "Jane",
    accountNumber: "5678",
    pin: "2222",
    balance: 5000,
  },
];

const ATM = () => {
  const [userList, setUserList] = useState(initialUsers);
  const [pin, setPin] = useState("");
  const [acc, setAcc] = useState("");
  const [amount, setAmount] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [transaction, setTransaction] = useState(null);

  const findUserIndex = () =>
    userList.findIndex(
      (u) => u.accountNumber === acc && u.pin === pin
    );

  const resetTransaction = () => {
    setTransaction(null);
    setAmount("");
    setPin("");
    setAcc("");
    setCurrentUser(null);
  };

  const sendEmail = ({
    account,
    type,
    amount,
    oldBalance,
    newBalance,
  }) => {
    emailjs.send(
      "service_53cuphc",
      "template_odcresp",
      {
        account,
        type,
        amount,
        oldBalance,
        newBalance,
        date: new Date().toLocaleString(),
      },
      "iZ1R7iXDvVi9w8PIL"
    )
      .then(() => {
        console.log("Email sent successfully");
      })
      .catch((err) => {
        console.error("Email failed:", err);
      });
  };

  const processTransaction = (type) => {
    const userIndex = findUserIndex();
    const amt = Number(amount);

    if (userIndex === -1) {
      alert("Invalid Account Number or PIN");
      return;
    }

    if (amt <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    if (type === "withdraw" && amt > userList[userIndex].balance) {
      alert("Insufficient balance");
      return;
    }

    const updatedUsers = [...userList];
    const oldBalance = updatedUsers[userIndex].balance;

    const newBalance =
      type === "withdraw"
        ? oldBalance - amt
        : oldBalance + amt;

    updatedUsers[userIndex] = {
      ...updatedUsers[userIndex],
      balance: newBalance,
    };

    setUserList(updatedUsers);
    setCurrentUser(updatedUsers[userIndex]);

    setTransaction({
      type,
      amount: amt,
      oldBalance,
      newBalance,
      date: new Date(),
    });

    sendEmail({
      account: updatedUsers[userIndex].accountNumber,
      type,
      amount: amt,
      oldBalance,
      newBalance,
    });
  };

  return (
    <div className="from-slate-100 to-slate-200 flex justify-center pt-16">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 space-y-6 border border-slate-200">
        <h1 className="text-2xl font-bold text-center text-slate-800">
          ATM Machine
        </h1>

        {!transaction && (
          <>
            <input
              type="text"
              placeholder="Account Number"
              className="w-full border border-slate-300 p-2 rounded-lg"
              value={acc}
              onChange={(e) => setAcc(e.target.value)}
            />

            <input
              type="password"
              placeholder="PIN"
              className="w-full border border-slate-300 p-2 rounded-lg"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
            />

            <input
              type="number"
              placeholder="Amount"
              className="w-full border border-slate-300 p-2 rounded-lg"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => processTransaction("withdraw")}
                className="flex-1 bg-rose-600 text-white py-2 rounded-lg"
              >
                Withdraw
              </button>

              <button
                onClick={() => processTransaction("deposit")}
                className="flex-1 bg-emerald-600 text-white py-2 rounded-lg"
              >
                Deposit
              </button>
            </div>
          </>
        )}

        {transaction && (
          <div className="space-y-4">
            <Receipt user={currentUser} transaction={transaction} />

            <button
              onClick={resetTransaction}
              className="w-full bg-blue-600 text-white py-2 rounded-lg"
            >
              New Transaction
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ATM;
