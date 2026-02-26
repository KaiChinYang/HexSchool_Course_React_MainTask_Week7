import React, { useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import useMessage from "../../hooks/useMessage";
import { useNavigate } from "react-router";

export default function AdminOrder() {
  const [orders, setOrders] = useState([]);
  const { showSuccess, showError } = useMessage();
  const navigate = useNavigate();
  async function getOrders() {
    try {
      const res = await api.getOrders();
      console.log(res);
      setOrders(res.data.orders);
      showSuccess("成功取得訂單");
    } catch (error) {
      showError("取得訂單失敗");
    }
  }
  function handleViewOrder(orderId) {
    navigate(`/admin/orderDetail/${orderId}`);
  }
  async function handleDeleteOrder(orderId) {
    try {
      await api.deleteOrder(orderId);
      showSuccess("刪除訂單成功");
      getOrders();
    } catch (error) {
      showError("刪除訂單失敗");
    }
  }
  useEffect(() => {
    getOrders();
  }, []);
  return (
    <div className="row">
      <div>訂單頁面</div>
      {orders.map((order) => (
        <div className="col-sm-6" key={order.id}>
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">{order.user.name}</h5>
              <p>{order.user.address}</p>
              <p>{order.user.tel}</p>

              <p className="card-text">消費金額: {order.total}</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => handleViewOrder(order.id)}
              >
                查看詳情
              </button>
              <button
                type="button"
                className="btn btn-danger m-3"
                onClick={() => handleDeleteOrder(order.id)}
              >
                刪除訂單
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
