const SampleItem = require("../models/SampleItem");
const { successResponse, errorResponse } = require("../utils/apiResponse");

const getSampleItems = async (req, res) => {
  try {
    const items = await SampleItem.find().limit(5).sort({ createdAt: -1 });
    return successResponse(res, {
      items,
    });
  } catch (error) {
    return errorResponse(res, "Unable to fetch sample items", 500);
  }
};

module.exports = {
  getSampleItems,
};
