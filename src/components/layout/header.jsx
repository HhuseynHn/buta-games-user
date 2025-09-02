"use client";
import React from "react";
import Logo from "../ui/logo";
import SearchInput from "../ui/search-input";
import Preference from "../ui/preference";
import Account from "../ui/account";
import Navbar from "../ui/navbar";

const Header = () => {
  return (
    <>
      <header>
        <div>
          <div>
            <Logo />
          </div>
          <div>
            <SearchInput />
          </div>
          <div>
            <ul>
              <li>
                <Preference />
              </li>
              <li>orders</li>
              <li>Basket</li>
              <li>
                <Account />
              </li>
            </ul>
          </div>
        </div>
        <div>
          <Navbar />
        </div>
      </header>
    </>
  );
};

export default Header;
