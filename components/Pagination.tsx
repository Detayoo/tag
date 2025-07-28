import ReactPaginate from "react-paginate";

export const Pagination = ({
  itemOffset,
  currentItems,
  pageCount,
  totalRecords,
  handlePageClick,
  currentPage,
  perPage,
  handlePerPage,
  isFetching,
}: {
  itemOffset: number;
  currentItems: any[];
  pageCount: number;
  totalRecords: number;
  handlePageClick: ({ selected }: { selected: any }) => void;
  currentPage: number;
  perPage: number;
  handlePerPage?: (e: any) => void;
  isFetching: boolean;
}) => {
  if (
    isFetching ||
    !totalRecords ||
    !currentItems ||
    currentItems?.length === 0
  ) {
    return null;
  }

  return (
    <div className="w-full py-6 bg-transparent flex items-center 2xs:gap-y-[15px] justify-between gap-x-2 text-[14px]">
      <div className="flex items-center gap-x-4">
        <select
          value={perPage}
          onChange={handlePerPage}
          // onChange={(e) => {
          //   setPerPage(e.target.value);
          //   if (reset) {
          //     reset();
          //   }
          // }}
          className="w-[60px] h-[30px] px-[2px] rounded-[5px] border-input-gray-border border-[1px] bg-transparent text-[13px] text-primary-black outline-none"
        >
          {/* <option value="1">1</option> */}
          <option value="10">10</option>
          <option value="20">20</option>
          <option value="50">50</option>
          <option value="100">100</option>
          <option value="200">200</option>
          <option value="500">500</option>
          <option value="1000">1000</option>
        </select>
        <p className="text-[14px] text-primary-black max-2xs:hidden">
          Showing {1 + itemOffset} to {itemOffset + currentItems?.length} of{" "}
          {totalRecords}
        </p>
      </div>
      {/* {pageCount > 1 && ( */}
      <ReactPaginate
        breakLabel="..."
        nextLabel="Next >"
        onPageChange={handlePageClick}
        pageRangeDisplayed={3}
        pageCount={pageCount}
        previousLabel="< Prev"
        renderOnZeroPageCount={null}
        className="flex items-center gap-x-1"
        pageLinkClassName="inline-flex justify-center px-[10px] rounded-[3px] py-[3px] cursor-pointer"
        activeLinkClassName="bg-primary text-white"
        previousLinkClassName="rounded-[3px] px-2 py-[3px] cursor-pointer"
        nextLinkClassName="rounded-[3px] px-2 py-[3px] cursor-pointer"
        disabledLinkClassName="rounded-[3px] px-1 py-[3px] opacity-50 cursor-not-allowed"
        breakLinkClassName="rounded-[3px] px-1 py-[3px] opacity-50 cursor-not-allowed"
        forcePage={currentPage}
      />
      {/* )} */}
    </div>
  );
};
