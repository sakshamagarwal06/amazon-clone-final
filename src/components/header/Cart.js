import React from 'react';
import Icon from '@mdi/react';
import { mdiCartOutline } from '@mdi/js';
import { Link } from 'react-router-dom';

import './Cart.scss';

import { useCartState } from 'cart-context';

// Import toast so you can trigger popups from here or other cart UI logic
import { toast } from 'react-toastify';

function Cart() {
  const { totalQuantity } = useCartState();

  // Example function in case you ever want to show a toast on cart icon click:
  // const showSampleToast = () => {
  //   toast.info('This is a sample notification!');
  // };

  return (
    <Link to="/cart" className="h-cart">
      <Icon path={mdiCartOutline} size={1.4} />
      <div className="h-cart__count">{totalQuantity}</div>
      {/* If you want a toast to show when clicking the icon, you can use onClick:
      <div onClick={showSampleToast}>
        <Icon path={mdiCartOutline} size={1.4} />
      </div>
      */}
    </Link>
  );
}

export default Cart;
