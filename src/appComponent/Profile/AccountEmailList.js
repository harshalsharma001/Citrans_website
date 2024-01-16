import React, { useState, useEffect, useCallback } from "react";
import styles from "./Profile.module.css";
import ReactPaginate from "react-paginate";
import { Row, Col, Form } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { STATUS_CODES } from "../../Utils/StatusCode";
import Toster from "../../Utils/Toster";
import Loader from "../../Common/LoadingSpinner";
import CitransApi from "../../helpers/Api";
import { userLogoutClear } from "../../Redux/Slices/userSlice";
import { PAGINATE } from "../../Utils/Constants";
import { debounce } from "lodash";
export default function AccountEmailList() {
  const { t } = useTranslation();

  const isAuthenticated = useSelector((state) => state.user.userToken);

  const dispatch = useDispatch();

  const itemsPerPage = PAGINATE.PER_PAGE;

  const [isloading, setIsloading] = useState(true);
  const [pageNumber, setPageNumber] = useState(1);
  const [totalRecords, setTotalRecords] = useState();
  const [searchKey, setSearchKey] = useState("");
  const [emailList, setEmailList] = useState([]);

  const cardsData = [
    {
      name: "Elijah smith",
      email: "elijahsmith52@gmail.com",
      position: "Sr. UI/UX Designer",
      location: "248 Dickens Key, Lake Jaysonside, MD 96941-4852",
    },
    {
      name: "Michael roy",
      email: "michaelroy789@gmail.com",
      position: "Sr. Apple Designer",
      location: "Apt. 712 5127 Dean CanBrandenville, MD 26913",
    },
    {
      name: "Thomas Admin",
      email: "thomasadmin@gmail.com",
      position: "Jr. UI/UX Designer",
      location: "Suite 898 466 Hansen Spurs, New Wilsonport, ME 33395-6037",
    },
    {
      name: "Elijah smith",
      email: "elijahsmith52@gmail.com",
      position: "Sr. UI/UX Designer",
      location: "248 Dickens Key, Lake Jaysonside, MD 96941-4852",
    },
    {
      name: "Michael roy",
      email: "michaelroy789@gmail.com",
      position: "Sr. Apple Designer",
      location: "Apt. 712 5127 Dean CanBrandenville, MD 26913",
    },
    {
      name: "Thomas Admin",
      email: "thomasadmin@gmail.com",
      position: "Jr. UI/UX Designer",
      location: "Suite 898 466 Hansen Spurs, New Wilsonport, ME 33395-6037",
    },
    {
      name: "Elijah smith",
      email: "elijahsmith52@gmail.com",
      position: "Sr. UI/UX Designer",
      location: "248 Dickens Key, Lake Jaysonside, MD 96941-4852",
    },
    {
      name: "Michael roy",
      email: "michaelroy789@gmail.com",
      position: "Sr. Apple Designer",
      location: "Apt. 712 5127 Dean CanBrandenville, MD 26913",
    },
  ];

  const handlePageChange = (selectedPage) => {
    const newPageNumber = selectedPage.selected + 1;
    setPageNumber(newPageNumber);
  };

  const handleGetEmailDetail = (pageNumber) => {
    setIsloading(true);
    let res = CitransApi.getEmailDetails(isAuthenticated, pageNumber);

    res.then((data) => {
      if (
        data.code == STATUS_CODES.INVALID_TOKEN ||
        data.data.code == STATUS_CODES.INVALID_TOKEN
      ) {
        dispatch(userLogoutClear());
        Toster(t("SESSION_EXPIRED"), "error");
      } else {
        setIsloading(false);
        setEmailList(data.data.emailList);
        setTotalRecords(data.data.count);
        console.log("handleGetEmailDetail... ", data);
      }
    });
  };

  const searchEmailDetail = (event) => {
    let res = CitransApi.searchEmailDetails(isAuthenticated, event);

    res.then((data) => {
      if (
        data.code == STATUS_CODES.INVALID_TOKEN ||
        data.data.code == STATUS_CODES.INVALID_TOKEN
      ) {
        dispatch(userLogoutClear());
        Toster(t("SESSION_EXPIRED"), "error");
      } else {
        setEmailList(data?.data.emailList);
      }
    });
  };

  useEffect(() => {
    handleGetEmailDetail(pageNumber);
  }, [pageNumber]);

  const delayedSearch = useCallback(
    debounce((event) => {
      searchEmailDetail(event);
    }, 300),
    []
  );

  const handleChange = (event) => {
    setSearchKey(event);
    delayedSearch(event);
  };

  return (
    <div>
      {isloading ? <Loader /> : null}
      <Row>
        <Col lg={6}>
          <Form>
            <Form.Group className="LoginInput">
              <Form.Label>{t("SEARCH")}</Form.Label>
              <Form.Control
                // className={styles.SearchField}
                type="search"
                placeholder={t("SEARCH_BY_EMAIL_NAME_LOCATION")}
                onChange={(e) => {
                  handleChange(e.target.value);
                }}
              />
            </Form.Group>
          </Form>
        </Col>
      </Row>
      <Row>
        {Array.isArray(emailList) &&
          emailList?.map((card, index) => (
            <Col lg={6} key={index}>
              <div className={styles.CardBody}>
                <h5>{card.name}</h5>
                <p>{card.email}</p>
                <p>
                  {t("POSITION")} : <span>{card.position_desc}</span>
                </p>
                <p>
                  {t("LOCATION")} : <span>{card.location}</span>
                </p>
              </div>
            </Col>
          ))}
      </Row>
      {emailList.length == 0 ? <div>{t("RESULT_NOT_FOUND")}</div> : null}
      {searchKey === "" ? (
        <div className={styles.tableDetail}>
          <div className={styles.totalRecord}>
            {totalRecords !== 0 ? (
              <p>
                {t("SHOWING")} {1 + pageNumber * 10 - 10}-
                {(pageNumber - 1) * 10 + emailList?.length} of {totalRecords}{" "}
                {t("RECORDS")}
              </p>
            ) : (
              ""
            )}
          </div>
          <div>
            {totalRecords > itemsPerPage && (
              <ReactPaginate
                previousLabel="Previous"
                nextLabel="Next"
                pageClassName="page-item"
                pageLinkClassName="page-link"
                previousLinkClassName="page-link"
                nextLinkClassName="page-link"
                breakLabel="..."
                breakLinkClassName="page-link"
                containerClassName="pagination"
                activeClassName="active"
                pageCount={Math.ceil(totalRecords / itemsPerPage)}
                marginPagesDisplayed={2}
                pageRangeDisplayed={5}
                onPageChange={handlePageChange}
              />
            )}
          </div>
        </div>
      ) : (
        ""
      )}
    </div>
  );
}
