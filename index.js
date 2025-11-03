const express = require('express');
const axios = require('axios');
const cors = require("cors");
const app = express();
const router = express.Router();

app.use(cors());
app.use(router);

router.route('/search').post(async (req, res) => {
    const queryTerm = req.query.q ? req.query.q : 'react';
    const page = req.query.page ? req.query.page : 1;
    const per_page = req.query.per_page ? req.query.per_page : 10;

    if (queryTerm) {
        let resp = await axios.get(`https://api.github.com/search/repositories?q=${queryTerm}&page=${page}&per_page=${per_page}`);
        if (resp === undefined) {
            res.status(400).json({ 'error': 'No data found', 'total_count': 0, 'incomplete_results': false, 'items': [] });
        }
        res.status(200).json({ 'total_count': resp.data.total_count, 'incomplete_results': resp.data.incomplete_results, 'items': resp.data.items });
    } else {
        res.status(400).json({ 'error': 'Please provide a search term.', 'total_count': 0, 'incomplete_results': false, 'items': [] });
    }
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ "status": "failure", "message": "Something broke!" });
});

app.listen(3000, () => {
    console.log('Server listening on port 3000');
});