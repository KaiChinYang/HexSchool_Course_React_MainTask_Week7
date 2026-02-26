import { useEffect, useState } from "react";
import api from "../../api/axiosInstance";
import { currency } from "../../utils/filter";
import useMessage from "../../hooks/useMessage";
import { useParams } from "react-router";

export default function AdminOrderDetail() {
  const [order, setOrder] = useState({});
  const [apiData, setApiData] = useState({});
  const { showError, showSuccess } = useMessage();
  const { id } = useParams();
  async function getOrderDetail() {
    try {
      const res = await api.getOrders();
      // 用 find() 直接取得單一物件，而不是陣列
      const orderDetail = res.data.orders.find((item) => item.id === id);
      //copy一份，好用來API使用
      setApiData({ ...orderDetail });
      if (orderDetail) {
        // 把 products 物件轉成陣列
        orderDetail.products = Object.values(orderDetail.products || {});
        setOrder(orderDetail);
        showSuccess("成功取得訂單");
      } else {
        showError("找不到該訂單");
      }
    } catch (error) {
      showError("取得訂單失敗");
    }
  }
  async function updateOrder(productId, e) {
    const newQty = parseInt(e.target.value);

    // 更新本地顯示並同時計算該筆商品的小計
    let itemFinal = 0;
    const updatedProducts = order.products.map((item) => {
      if (item.id === productId) {
        itemFinal = item.product.price * newQty;
        return {
          ...item,
          qty: newQty,
          final_total: itemFinal,
        };
      }
      return item;
    });

    // 計算新的總計
    const newTotal = updatedProducts.reduce(
      (sum, item) => sum + item.final_total,
      0,
    );

    setOrder({
      ...order,
      products: updatedProducts,
      total: newTotal,
    });

    // 準備 API 資料，包含新的 totals 和變更品項小計
    const data = {
      ...apiData,
      products: {
        ...apiData.products,
        [productId]: {
          ...apiData.products[productId],
          qty: newQty,
          final_total: itemFinal, // 只更新這一筆的小計
        },
      },
      total: newTotal,
    };
    console.log("payload", data);
    try {
      const response = await api.updateOrder(id, data);
      showSuccess("成功更新訂單");
      // 重新取得詳細資料，保證 state 與後端一致
      getOrderDetail();
    } catch (error) {
      showError("更新訂單失敗");
      getOrderDetail(); // 失敗時重新取得資料
    }
  }
  useEffect(() => {
    getOrderDetail();
  }, [id]);

  return (
    <div className="container">
      <h2>訂單詳情</h2>
      {/* <form className="mt-4 mb-4">
        <div className="row">
          <div className="col-md-6">
            <h5>客戶資訊</h5>

            <div className="mb-3">
              <label className="form-label">姓名</label>
              <input
                type="text"
                className="form-control"
                value={order.user?.name || ""}
                readOnly // 若要編輯，移除這一行並加 onChange
              />
            </div>

            <div className="mb-3">
              <label className="form-label">電話</label>
              <input
                type="text"
                className="form-control"
                value={order.user?.tel || ""}
                readOnly
              />
            </div>

            <div className="mb-3">
              <label className="form-label">地址</label>
              <input
                type="text"
                className="form-control"
                value={order.user?.address || ""}
                readOnly
              />
            </div>
          </div>

          <div className="col-md-6">
            <h5>訂單資訊</h5>

            <div className="mb-3">
              <label className="form-label">訂單編號</label>
              <input
                type="text"
                className="form-control"
                value={order.id || ""}
                readOnly
              />
            </div>

            <div className="mb-3">
              <label className="form-label">建立日期</label>
              <input
                type="text"
                className="form-control"
                value={order.create_at || ""}
                readOnly
              />
            </div>

            <div className="mb-3">
              <label className="form-label">訂單狀態</label>
              <input
                type="text"
                className="form-control"
                value={order.is_paid ? "客戶已完成付款" : "尚未付款"}
                readOnly
              />
            </div>

            <div className="mb-3">
              <label className="form-label">客戶留言</label>
              <input
                type="text"
                className="form-control"
                value={order.message || ""}
                readOnly
              />
            </div>
          </div>
        </div>
      </form> */}
      <div className="mt-4 mb-4">
        <div className="row">
          <div className="col-md-6">
            <h5>客戶資訊</h5>
            <p>
              <strong>姓名：</strong>
              {order.user?.name}
            </p>
            <p>
              <strong>電話：</strong>
              {order.user?.tel}
            </p>
            <p>
              <strong>地址：</strong>
              {order.user?.address}
            </p>
          </div>
          <div className="col-md-6">
            <h5>訂單資訊</h5>
            <p>
              <strong>訂單編號：</strong>
              {order.id}
            </p>
            <p>
              <strong>建立日期：</strong>
              {order.create_at}
            </p>
            <p>
              <strong>訂單狀態：</strong>
              {order.is_paid ? "客戶已完成付款" : "尚未付款"}
            </p>
            <p>
              <strong>客戶留言：</strong>
              {order.message ? order.message : "無"}
            </p>
          </div>
        </div>
      </div>

      <h5>訂單商品</h5>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">品名</th>
            <th scope="col">單價</th>
            <th scope="col">數量</th>
            <th scope="col">小計</th>
          </tr>
        </thead>
        <tbody>
          {order.products?.map((item) => (
            <tr key={item.id}>
              <th scope="row">{item.product.title}</th>
              <td>{currency(item.product.price)}</td>
              <td>
                <input
                  type="number"
                  value={item.qty}
                  className="text-end"
                  onChange={(e) => updateOrder(item.id, e)}
                />
              </td>
              <td className="text-end">{currency(item.final_total)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td className="text-end" colSpan="3">
              <strong>總計</strong>
            </td>
            <td className="text-end">
              <strong>{currency(order.total)}</strong>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
