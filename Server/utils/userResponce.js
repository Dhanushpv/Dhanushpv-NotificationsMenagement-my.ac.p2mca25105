exports.successResponce = function successResponce(api_data){

    let res = {
        status: "success",
        statusCode: 200,
        data: api_data.data,
        message: api_data.message

    }
    return res;

}

exports.errorResponce = function errorResponce(api_data){

    let res = {
        status: "error",
        statusCode: 400,
        data: api_data.data,
        message: api_data.message
    }
    return res;
}