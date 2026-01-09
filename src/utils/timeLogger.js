const getResponseTime = (start, end) => {
  return Math.round(end - start);
};

module.exports =  {
  getResponseTime
}