import React, { useContext, useEffect, useState } from "react";

import LumangiLogo from "../assets/images/LumangiLogo.svg";
import RewardWheel from "../assets/images/RewardWheel.svg";

import Button from "../UI/Button";
import { useWeb3React } from "@web3-react/core";
import ConnectWallet from "./auth/ConnectWallet";
import { AuthContext, ActionTypes } from "../contexts/AuthContext";
import { getUserSettings, updateUserSettings, UserSettings } from "../services/userService";
// const style = {
//   position: "absolute" as "absolute",
//   top: "50%",
//   left: "50%",
//   transform: "translate(-50%, -50%)",
//   // width: 400,
//   p: 4,
// };

export function Header() {
  const { updateAuthAction, isAuthenticated } = useContext(AuthContext);
  const { account } = useWeb3React();

  const handleLogin = () => {
    updateAuthAction(ActionTypes.Login);
  }; //TODO
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  const [selectedWallet, setSelectedWallet] = useState<
    "MetaMask" | "WalletConnect" | "Coinbase" | null
  >(null);
  useEffect(() => {
    if (account && selectedWallet) {
      setIsAuthModalOpen(false);
    }
  }, [account, selectedWallet]);

  const [showSettings, setShowSettings] = useState(false);
  const [userSettings, setUserSettings] = useState<UserSettings | null>(null);
  

  const handleOpenSettings = async () => {
      try {
        const res = await getUserSettings();
        setUserSettings(res.data);
        setShowSettings(true);
      } catch (err) {
        console.error("Error loading settings", err);
      }
    };
  
    const handleToggleSetting = async (key: keyof UserSettings) => {
      if (!userSettings) return;
      const updated = { ...userSettings, [key]: !userSettings[key] };
      setUserSettings(updated);
      await updateUserSettings(updated); // Actualiza en el backend
    };

  return (
    <>
      <div className="flex items-center justify-between w-screen px-20 mt-5 mb-10">
        <div className="flex items-center">
          <div
            className="rounded-lg"
            style={{
              background: "linear-gradient(135deg, #414593 0%, #00022E 100%)",
              backgroundBlendMode: "hard-light",
            }}
          >
            {isAuthenticated && (
              <div className="flex h-full px-4 py-1">
                <img src={RewardWheel} alt="RewardWheel" className="" />

                <div className="self-end mx-2 text-xl text-white">
                  Bright Mba
                </div>
                <div className="px-1 text-xs text-white bg-[#5856D6] rounded-full h-fit">
                  Beginner
                </div>
              </div>
            )}
            <div className="w-full h-1 rounded-full bg-neutral-200 dark:bg-neutral-600">
              <div
                className="h-1 bg-[#FF073A] rounded-full "
                style={{ width: "45%" }}
              ></div>
            </div>
          </div>
          {isAuthenticated && (
            <div className="flex items-center justify-end px-2 py-1 ml-40 bg-white rounded-lg h-fit">
              <img src={RewardWheel} alt="RewardWheel" className="w-10 h-10" />
              <div className="flex flex-col w-full text-xs">
                <div>Next Roll:</div>
                <div>8h 13m 22s</div>
              </div>
            </div>
          )}
        </div>
        <div className="flex items-center self-center justify-self-center">
          <a className="w-full h-full" href="/">
            <img
              src={LumangiLogo}
              alt="logo"
              className="max-w-full ml-4 w-60 "
            />
          </a>
        </div>
        <div className="flex self-center justify-end space-x-4 justify-self-end ">
          {!isAuthenticated && (
            <Button
              color="default"
              onClick={handleLogin}
              label="Register/Login"
              customStyle="!text-white border-white border border-opacity-50"
              title="Coming Soon!!"
            />
          )}
          <Button
            onClick={() => setIsAuthModalOpen(true)}
            label={!!account ? account : "Connect Wallet"}
            color="dangerText"
            disabled={!!account}
            customStyle=" w-40 text-ellipsis overflow-hidden whitespace-nowrap "
            title={account ? account : ""}
          />
          <Button
                    color="default"
                    label="Settings"
                    size={"sm"}
                    customStyle="!text-white ml-auto bg-gray-700"
                    onClick={handleOpenSettings}
                  />
          <ConnectWallet
            isModalOpen={isAuthModalOpen}
            setIsModalOpen={setIsAuthModalOpen}
            setSelectedWallet={setSelectedWallet}
          />
        </div>
      </div>
      {showSettings && userSettings && (
        <div className="absolute right-20 top-16 z-50 bg-black border border-gray-700 p-6 rounded-xl shadow-2xl w-80">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-white font-bold">User Settings</h3>
            <button onClick={() => setShowSettings(false)} className="text-gray-400">X</button>
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-300">Notifications</span>
              <input 
                type="checkbox" 
                checked={userSettings.notifications} 
                onChange={() => handleToggleSetting('notifications')}
              />
            </div>
            <div className="flex justify-between">
              <span className="text-gray-300">Dark Mode</span>
              <input 
                type="checkbox" 
                checked={userSettings.dark_mode} 
                onChange={() => handleToggleSetting('dark_mode')}
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;
