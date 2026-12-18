'use strict';

const assert           = require('assert');

const plugins          = require('../../index');

describe('generateFacebookImageLink plugin', function(){

	it('should generate a valid facebook image link', function() {
		assert.equal(plugins.generateFacebookImageLink("0507d1431d3e9ad5b16e32ec64495df8"), "https://graph.facebook.com/0507d1431d3e9ad5b16e32ec64495df8/picture?type=large");
		assert.equal(plugins.generateFacebookImageLink("ahmad.a.assaf"), "https://graph.facebook.com/ahmad.a.assaf/picture?type=large");
		assert.equal(plugins.generateFacebookImageLink("0507d1431d3e9ad5b16e32ec64495df8", "firstName"), "https://graph.facebook.com/0507d1431d3e9ad5b16e32ec64495df8/picture?type=large");
	});

  it('should return null if no valid arguments are passed', function(){
      assert.equal(plugins.generateFacebookImageLink(), null);
      assert.equal(plugins.generateFacebookImageLink(true), null);
      assert.equal(plugins.generateFacebookImageLink({}), null);
      assert.equal(plugins.generateFacebookImageLink(undefined), null);
  });
});




describe('generateFacebookImageLink plugin (2.0)', function(){
    it('should trim and encode the id', function() {
        assert.equal(plugins.generateFacebookImageLink("  a b  "), "https://graph.facebook.com/a%20b/picture?type=large");
        assert.equal(plugins.generateFacebookImageLink("   "), null);
    });
});
